import express, { Request, Response } from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import { AgentStorage } from './storage';
import { AgentEngine } from './agentEngine';
import { Agent, AgentExecution } from './types';

const app = express();
const PORT = process.env.PORT || 3001;

const storage = new AgentStorage();
const engine = new AgentEngine();

app.use(cors());
app.use(express.json());

// Initialize storage
storage.initialize().catch(console.error);

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Get all agents
app.get('/api/agents', async (req: Request, res: Response) => {
  try {
    const agents = await storage.getAllAgents();
    res.json(agents);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch agents' });
  }
});

// Get single agent
app.get('/api/agents/:id', async (req: Request, res: Response) => {
  try {
    const agent = await storage.getAgent(req.params.id);
    if (!agent) {
      return res.status(404).json({ error: 'Agent not found' });
    }
    res.json(agent);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch agent' });
  }
});

// Create agent
app.post('/api/agents', async (req: Request, res: Response) => {
  try {
    const now = new Date().toISOString();
    const agent: Agent = {
      id: uuidv4(),
      name: req.body.name || 'Untitled Agent',
      description: req.body.description || '',
      prompt: req.body.prompt || '',
      instructions: req.body.instructions || '',
      tools: req.body.tools || [],
      actions: req.body.actions || [],
      context: req.body.context || '',
      status: req.body.status || 'draft',
      createdAt: now,
      updatedAt: now
    };

    const created = await storage.createAgent(agent);
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create agent' });
  }
});

// Update agent
app.put('/api/agents/:id', async (req: Request, res: Response) => {
  try {
    const updates = {
      name: req.body.name,
      description: req.body.description,
      prompt: req.body.prompt,
      instructions: req.body.instructions,
      tools: req.body.tools,
      actions: req.body.actions,
      context: req.body.context,
      status: req.body.status
    };

    const updated = await storage.updateAgent(req.params.id, updates);
    if (!updated) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update agent' });
  }
});

// Delete agent
app.delete('/api/agents/:id', async (req: Request, res: Response) => {
  try {
    const deleted = await storage.deleteAgent(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete agent' });
  }
});

// Execute/test agent
app.post('/api/agents/:id/execute', async (req: Request, res: Response) => {
  try {
    const agent = await storage.getAgent(req.params.id);
    if (!agent) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    const execution: AgentExecution = {
      agentId: req.params.id,
      input: req.body.input || '',
      timestamp: new Date().toISOString()
    };

    const result = await engine.executeAgent(agent, execution);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to execute agent' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 AgentForge server running on http://localhost:${PORT}`);
});
