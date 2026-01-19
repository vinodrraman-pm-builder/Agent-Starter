export interface Tool {
  id: string;
  name: string;
  description: string;
  parameters: ToolParameter[];
}

export interface ToolParameter {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'object' | 'array';
  description: string;
  required: boolean;
}

export interface Action {
  id: string;
  name: string;
  type: 'api_call' | 'data_query' | 'workflow' | 'custom';
  config: Record<string, any>;
}

export interface Agent {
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

export interface AgentExecution {
  agentId: string;
  input: string;
  timestamp: string;
}

export interface AgentExecutionResult {
  success: boolean;
  output: string;
  executionTime: number;
  toolsUsed: string[];
  error?: string;
}
