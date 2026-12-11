module.exports = {
  apps: [
    {
      name: "koopi-web",
      cwd: "/root/koopi",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3104 -H 127.0.0.1",
      instances: 1,
      autorestart: true,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: "3104",
      },
    },
  ],
};
