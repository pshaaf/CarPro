import { Octokit } from '@octokit/rest';
import { execSync } from 'child_process';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function getUncachableGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

async function createRepoAndPush() {
  try {
    const octokit = await getUncachableGitHubClient();
    
    const { data: user } = await octokit.users.getAuthenticated();
    console.log(`Authenticated as: ${user.login}`);
    
    console.log('Creating repository CarPro...');
    const { data: repo } = await octokit.repos.createForAuthenticatedUser({
      name: 'CarPro',
      description: 'Vehicle Marketplace Mobile App - React Native/Expo',
      private: false,
      auto_init: false,
    });
    
    console.log(`Repository created: ${repo.html_url}`);
    
    const accessToken = await getAccessToken();
    const remoteUrl = `https://${user.login}:${accessToken}@github.com/${user.login}/CarPro.git`;
    
    try {
      execSync('git remote remove origin', { stdio: 'pipe' });
    } catch (e) {
    }
    
    execSync(`git remote add origin ${remoteUrl}`, { stdio: 'inherit' });
    console.log('Remote origin added');
    
    execSync('git add -A', { stdio: 'inherit' });
    try {
      execSync('git commit -m "Initial commit: CarPro vehicle marketplace app"', { stdio: 'inherit' });
    } catch (e) {
      console.log('No new changes to commit');
    }
    
    console.log('Pushing to GitHub...');
    execSync('git push -u origin main', { stdio: 'inherit' });
    
    console.log(`\nSuccess! Repository available at: ${repo.html_url}`);
    
  } catch (error: any) {
    if (error.status === 422) {
      console.log('Repository already exists. Pushing to existing repo...');
      const octokit = await getUncachableGitHubClient();
      const { data: user } = await octokit.users.getAuthenticated();
      const accessToken = await getAccessToken();
      const remoteUrl = `https://${user.login}:${accessToken}@github.com/${user.login}/CarPro.git`;
      
      try {
        execSync('git remote remove origin', { stdio: 'pipe' });
      } catch (e) {}
      
      execSync(`git remote add origin ${remoteUrl}`, { stdio: 'inherit' });
      execSync('git add -A', { stdio: 'inherit' });
      try {
        execSync('git commit -m "Update: CarPro vehicle marketplace app"', { stdio: 'inherit' });
      } catch (e) {}
      execSync('git push -u origin main --force', { stdio: 'inherit' });
      console.log(`\nSuccess! Repository available at: https://github.com/${user.login}/CarPro`);
    } else {
      console.error('Error:', error.message);
      throw error;
    }
  }
}

createRepoAndPush();
