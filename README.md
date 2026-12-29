# Checkpoint: Deployment of a MERN app on Microsoft Azure

A todo app with user accounts, made with MongoDB, Express, React and Node.js.

It combines my two projects [todo-app-back](https://github.com/KAMLI10/todo-app-back) (API) and [todo-app-rtk-api](https://github.com/KAMLI10/todo-app-rtk-api) (React) in one app, so one Azure Web App can run everything.

## How it works

- `npm run build` builds the React app into the `public` folder.
- Express serves the API on `/api` and the React app on every other address.
- The database is on MongoDB Atlas.
- Passwords and secrets are environment variables. They are never in the code.

## Run on a computer

1. `npm install`
2. Copy `.env.example` to `.env` and fill in the values.
3. `npm run build`
4. `npm start`, then open http://localhost:3001

## Deploy on Azure

1. **MongoDB Atlas:** create a free cluster, a database user, and allow the Azure addresses in Network Access.
2. **Azure Portal:** Create a resource > Web App. Publish: Code, runtime: Node LTS, system: Linux.
3. **Environment variables:** add the names from `.env.example` in the Web App settings.
4. **Deployment Center:** choose GitHub, then this repository and the `main` branch. Azure adds a GitHub Actions workflow that builds and deploys the app after each push.
5. Open the URL of the Web App and test it: register, add, edit, complete and delete a todo.
