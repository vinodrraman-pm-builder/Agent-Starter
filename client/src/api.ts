import { Agent, AgentExecutionResult } from './types';

const API_BASE = '/api';

export const api = {
  async getAgents(): Promise<Agent[]> {
    const response = await fetch(`${API_BASE}/agents`);
    if (!response.ok) throw new Error('Failed to fetch agents');
    return response.json();
  },

  async getAgent(id: string): Promise<Agent> {
    const response = await fetch(`${API_BASE}/agents/${id}`);
    if (!response.ok) throw new Error('Failed to fetch agent');
    return response.json();
  },

  async createAgent(agent: Partial<Agent>): Promise<Agent> {
    const response = await fetch(`${API_BASE}/agents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(agent)
    });
    if (!response.ok) throw new Error('Failed to create agent');
    return response.json();
  },

  async updateAgent(id: string, updates: Partial<Agent>): Promise<Agent> {
    const response = await fetch(`${API_BASE}/agents/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    if (!response.ok) throw new Error('Failed to update agent');
    return response.json();
  },

  async deleteAgent(id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/agents/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete agent');
  },

  async executeAgent(id: string, input: string): Promise<AgentExecutionResult> {
    const response = await fetch(`${API_BASE}/agents/${id}/execute`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input })
    });
    if (!response.ok) throw new Error('Failed to execute agent');
    return response.json();
  }
};
