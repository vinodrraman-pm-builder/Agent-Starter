import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Agent } from '../types';
import { api } from '../api';

export function Dashboard() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadAgents();
  }, []);

  const loadAgents = async () => {
    try {
      setLoading(true);
      const data = await api.getAgents();
      setAgents(data);
    } catch (err) {
      setError('Failed to load agents');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAgent = async () => {
    try {
      const agent = await api.createAgent({
        name: 'New Agent',
        description: 'Describe what this agent does',
        prompt: '',
        instructions: 'You are a helpful AI agent.',
        tools: [],
        actions: [],
        context: '',
        status: 'draft'
      });
      navigate(`/builder/${agent.id}`);
    } catch (err) {
      setError('Failed to create agent');
    }
  };

  if (loading) {
    return <div className="loading">Loading agents...</div>;
  }

  return (
    <div className="dashboard">
      {error && <div className="error">{error}</div>}

      <div className="dashboard-header">
        <h1 className="dashboard-title">My Agents</h1>
        <button className="btn btn-primary" onClick={handleCreateAgent}>
          + Create Agent
        </button>
      </div>

      {agents.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🤖</div>
          <h2 className="empty-state-title">No agents yet</h2>
          <p className="empty-state-text">
            Create your first agent to get started
          </p>
          <button className="btn btn-primary" onClick={handleCreateAgent}>
            Create Your First Agent
          </button>
        </div>
      ) : (
        <div className="agents-grid">
          {agents.map(agent => (
            <div
              key={agent.id}
              className="agent-card"
              onClick={() => navigate(`/builder/${agent.id}`)}
            >
              <div className="agent-card-header">
                <div>
                  <h3 className="agent-card-title">{agent.name}</h3>
                  <p className="agent-card-description">
                    {agent.description || 'No description'}
                  </p>
                </div>
                <span className={`agent-status ${agent.status}`}>
                  {agent.status}
                </span>
              </div>
              <div className="agent-card-meta">
                <span>{agent.tools.length} tools</span>
                <span>{agent.actions.length} actions</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
