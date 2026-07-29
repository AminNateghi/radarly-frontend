# Radarly Frontend

After the protests and killings of protesters by the Iranian government in January, the internet was completely cut off, even access to a simple Google search was unavailable. The internet of VPSs inside Iran was also cut off from the internet. If you bought a VPS, you could not install nginx or even nodejs on it because there was no internet, but the money for the purchased service will be taken from you and will not be refunded.
I was forced to create a project to check the internet status and access to international sites on VPSs. The initial version was very simple, just pinging the sites. Then in the next version, I wrote a backend with NestJS to check the status of the sites and a frontend with React + TypeScript was created for this service to display the status of the sites graphically. Now that the internet on the VPS has returned incompletely after about 4 months, I am publishing the source of this project. I know it is not a complete project, but it met my needs.

## Installation

```bash
pnpm install
```

## Run in development mode
Before running, the [backend](https://github.com/AminNateghi/radarly-backend) version of the project must be running.

```bash 
pnpm dev
```

## Build the project

```bash
pnpm build
``` 