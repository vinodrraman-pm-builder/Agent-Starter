# AgentForge

A powerful agent builder application that lets you create and configure AI agents through an intuitive interface. Inspired by enterprise agent platforms, AgentForge provides a complete workspace for designing, testing, and deploying AI agents.

## Features

- **Visual Agent Builder**: Create agents with an intuitive drag-and-drop interface
- **Natural Language Configuration**: Define agent behavior through prompts and instructions
- **Tool Management**: Add and configure tools that agents can use
- **Action Workflows**: Set up actions and workflows for agents to execute
- **Testing Playground**: Test agents in real-time with instant feedback
- **Agent Library**: Manage multiple agents in a centralized dashboard
- **Status Management**: Track agent lifecycle (Draft, Active, Inactive)

## Architecture

### Backend (Node.js + TypeScript + Express)
- RESTful API for agent CRUD operations
- Agent execution engine
- File-based storage system
- Real-time agent testing

### Frontend (React + TypeScript + Vite)
- Modern, responsive UI
- Agent builder workspace
- Dashboard for managing agents
- Testing playground

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Agent-Starter
```

2. Install dependencies:
```bash
npm install
cd client && npm install && cd ..
```

3. Start the development server:
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:3001
- Frontend development server on http://localhost:3000

### Production Build

```bash
npm run build
npm start
```

## Usage

### Creating an Agent

1. Click "Create Agent" from the dashboard
2. Configure your agent:
   - **Name**: Give your agent a descriptive name
   - **Description**: Explain what the agent does
   - **Instructions**: Define the agent's behavior and personality
   - **Context & Knowledge**: Add domain-specific knowledge
   - **Status**: Set to Draft, Active, or Inactive

3. Add Tools:
   - Click "Add Tool" to configure tools the agent can use
   - Define tool names, descriptions, and parameters

4. Add Actions:
   - Click "Add Action" to create workflows
   - Choose action type: API Call, Data Query, Workflow, or Custom
   - Configure action parameters

5. Test your agent:
   - Use the testing playground at the bottom
   - Enter test inputs and see real-time responses
   - View execution time and tools used

6. Save your agent when ready

### Managing Agents

- **Dashboard**: View all your agents in a card-based layout
- **Edit**: Click any agent card to open the builder
- **Delete**: Remove agents you no longer need
- **Status**: Track which agents are active, in draft, or inactive

## API Reference

### Endpoints

- `GET /api/agents` - List all agents
- `GET /api/agents/:id` - Get a specific agent
- `POST /api/agents` - Create a new agent
- `PUT /api/agents/:id` - Update an agent
- `DELETE /api/agents/:id` - Delete an agent
- `POST /api/agents/:id/execute` - Execute/test an agent

### Agent Schema

```typescript
interface Agent {
  id: string;
  name: string;
  description: string;
  prompt: string;
  instructions: string;
  tools: Tool[];
  actions: Action[];
  context: string;
  status: 'draft' | 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}
```

## Technology Stack

- **Frontend**: React 18, TypeScript, React Router, Vite
- **Backend**: Node.js, Express, TypeScript
- **Development**: tsx, concurrently
- **Storage**: File-based JSON storage

## Project Structure

```
Agent-Starter/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── types.ts       # TypeScript types
│   │   ├── api.ts         # API client
│   │   ├── styles.css     # Application styles
│   │   ├── App.tsx        # Main App component
│   │   └── main.tsx       # Entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── server/                # Backend Node.js application
│   ├── types.ts          # TypeScript types
│   ├── storage.ts        # Data storage layer
│   ├── agentEngine.ts    # Agent execution engine
│   ├── index.ts          # Express server
│   └── tsconfig.json
├── data/                 # Agent data storage (auto-generated)
├── package.json
└── README.md
```

## Development

### Running in Development Mode

```bash
npm run dev
```

This runs both the frontend and backend concurrently with hot-reload enabled.

### Backend Only

```bash
npm run server
```

### Frontend Only

```bash
npm run client
```

## Future Enhancements

- Integration with LLM APIs (OpenAI, Anthropic, etc.)
- Advanced tool configuration with parameter validation
- Agent versioning and rollback
- Analytics and usage tracking
- Export/Import agent configurations
- Collaborative editing
- Agent templates library
- Real-time collaboration

## License

MIT