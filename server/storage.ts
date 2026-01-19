import fs from 'fs/promises';
import path from 'path';
import { Agent } from './types';

const DATA_DIR = path.join(__dirname, '../data');
const AGENTS_FILE = path.join(DATA_DIR, 'agents.json');

export class AgentStorage {
  private agents: Agent[] = [];

  async initialize(): Promise<void> {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });

      try {
        const data = await fs.readFile(AGENTS_FILE, 'utf-8');
        this.agents = JSON.parse(data);
      } catch (error) {
        // File doesn't exist, start with empty array
        this.agents = [];
        await this.save();
      }
    } catch (error) {
      console.error('Failed to initialize storage:', error);
      throw error;
    }
  }

  private async save(): Promise<void> {
    await fs.writeFile(AGENTS_FILE, JSON.stringify(this.agents, null, 2));
  }

  async getAllAgents(): Promise<Agent[]> {
    return this.agents;
  }

  async getAgent(id: string): Promise<Agent | undefined> {
    return this.agents.find(agent => agent.id === id);
  }

  async createAgent(agent: Agent): Promise<Agent> {
    this.agents.push(agent);
    await this.save();
    return agent;
  }

  async updateAgent(id: string, updates: Partial<Agent>): Promise<Agent | undefined> {
    const index = this.agents.findIndex(agent => agent.id === id);
    if (index === -1) return undefined;

    this.agents[index] = {
      ...this.agents[index],
      ...updates,
      id, // Prevent ID change
      updatedAt: new Date().toISOString()
    };

    await this.save();
    return this.agents[index];
  }

  async deleteAgent(id: string): Promise<boolean> {
    const initialLength = this.agents.length;
    this.agents = this.agents.filter(agent => agent.id !== id);

    if (this.agents.length < initialLength) {
      await this.save();
      return true;
    }

    return false;
  }
}
