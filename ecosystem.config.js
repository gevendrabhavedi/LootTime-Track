module.exports = {
  apps: [
    {
      name: 'loottime-frontend',
      script: 'node_modules/.bin/next',
      args: 'start',
      cwd: '/var/www/loottime-track',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
    },
    {
      name: 'loottime-backend',
      script: 'dist/server.js',
      cwd: '/var/www/loottime-track',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
      error_file: 'logs/backend-error.log',
      out_file: 'logs/backend-out.log',
    },
  ],
};