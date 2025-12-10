require('dotenv').config();
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 4000;

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// GraphQL schema
const schema = buildSchema(`
  type Query {
    hello: String
    controls: [Control]
  }
  
  type Control {
    id: ID!
    number: String!
    title: String!
    family: String!
    status: String!
  }
`);

// Root resolver
const root = {
  hello: () => 'RMF API is running!',
  controls: async () => {
    // Mock data for now
    return [
      { id: '1', number: 'AC-1', title: 'Access Control Policy and Procedures', family: 'Access Control', status: 'Implemented' },
      { id: '2', number: 'AC-2', title: 'Account Management', family: 'Access Control', status: 'In Progress' },
      { id: '3', number: 'AU-1', title: 'Audit and Accountability Policy and Procedures', family: 'Audit and Accountability', status: 'Not Started' },
    ];
  },
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true,
}));

// Health check endpoint
app.get('/healthz', (req, res) => {
  res.status(200).send('OK');
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'RMF API Server',
    graphql: '/graphql',
    health: '/healthz'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 RMF API Server running on port ${PORT}`);
  console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
  console.log(`❤️  Health check: http://localhost:${PORT}/healthz`);
});
