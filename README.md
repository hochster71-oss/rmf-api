# RMF API Backend

Node.js/Express GraphQL server for DoD RMF compliance management.

## Features

- GraphQL API for RMF controls management
- PostgreSQL database integration
- JWT authentication
- Integration with Jira and Confluence
- Health check endpoint

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm start
```

## API Endpoints

- `/graphql` - GraphQL endpoint (GraphiQL enabled in development)
- `/healthz` - Health check endpoint
