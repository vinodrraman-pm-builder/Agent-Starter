import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Agent, Tool, Action, AgentExecutionResult } from '../types';
import { api } from '../api';

export function AgentBuilder() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [agent, setAgent] = useState<Agent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const [testInput, setTestInput] = useState('');
  const [testResult, setTestResult] = useState<AgentExecutionResult | null>(null);
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    if (id) {
      loadAgent(id);
    }
  }, [id]);

  const loadAgent = async (agentId: string) => {
    try {
      setLoading(true);
      const data = await api.getAgent(agentId);
      setAgent(data);
    } catch (err) {
      setError('Failed to load agent');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!agent || !id) return;

    try {
      setSaving(true);
      await api.updateAgent(id, agent);
    } catch (err) {
      setError('Failed to save agent');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!id || !confirm('Are you sure you want to delete this agent?')) return;

    try {
      await api.deleteAgent(id);
      navigate('/');
    } catch (err) {
      setError('Failed to delete agent');
    }
  };

  const handleTest = async () => {
    if (!id || !testInput.trim()) return;

    try {
      setTesting(true);
      const result = await api.executeAgent(id, testInput);
      setTestResult(result);
    } catch (err) {
      setError('Failed to test agent');
    } finally {
      setTesting(false);
    }
  };

  const addTool = () => {
    if (!agent) return;

    const newTool: Tool = {
      id: Date.now().toString(),
      name: 'New Tool',
      description: 'Tool description',
      parameters: []
    };

    setAgent({
      ...agent,
      tools: [...agent.tools, newTool]
    });
  };

  const removeTool = (toolId: string) => {
    if (!agent) return;
    setAgent({
      ...agent,
      tools: agent.tools.filter(t => t.id !== toolId)
    });
  };

  const addAction = () => {
    if (!agent) return;

    const newAction: Action = {
      id: Date.now().toString(),
      name: 'New Action',
      type: 'custom',
      config: {}
    };

    setAgent({
      ...agent,
      actions: [...agent.actions, newAction]
    });
  };

  const removeAction = (actionId: string) => {
    if (!agent) return;
    setAgent({
      ...agent,
      actions: agent.actions.filter(a => a.id !== actionId)
    });
  };

  if (loading) {
    return <div className="loading">Loading agent...</div>;
  }

  if (!agent) {
    return <div className="error">Agent not found</div>;
  }

  return (
    <div className="builder">
      <div className="builder-main">
        {error && <div className="error">{error}</div>}

        <div className="section">
          <h2 className="section-title">Agent Configuration</h2>

          <div className="form-group">
            <label className="form-label">Agent Name</label>
            <input
              type="text"
              className="form-input"
              value={agent.name}
              onChange={e => setAgent({ ...agent, name: e.target.value })}
              placeholder="Enter agent name"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              value={agent.description}
              onChange={e => setAgent({ ...agent, description: e.target.value })}
              placeholder="What does this agent do?"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Instructions</label>
            <textarea
              className="form-textarea"
              value={agent.instructions}
              onChange={e => setAgent({ ...agent, instructions: e.target.value })}
              placeholder="System instructions for the agent"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Context & Knowledge</label>
            <textarea
              className="form-textarea"
              value={agent.context}
              onChange={e => setAgent({ ...agent, context: e.target.value })}
              placeholder="Add context, data, or knowledge the agent should use"
              style={{ minHeight: '150px' }}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              className="form-select"
              value={agent.status}
              onChange={e => setAgent({ ...agent, status: e.target.value as any })}
            >
              <option value="draft">Draft</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 className="section-title">Tools</h2>
            <button className="btn btn-outline" onClick={addTool}>
              + Add Tool
            </button>
          </div>

          <div className="tool-list">
            {agent.tools.length === 0 ? (
              <p style={{ color: '#6c757d' }}>No tools configured</p>
            ) : (
              agent.tools.map(tool => (
                <div key={tool.id} className="tool-item">
                  <div className="tool-header">
                    <div>
                      <div className="tool-name">{tool.name}</div>
                      <div className="tool-description">{tool.description}</div>
                    </div>
                    <button className="btn-remove" onClick={() => removeTool(tool.id)}>
                      ×
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 className="section-title">Actions</h2>
            <button className="btn btn-outline" onClick={addAction}>
              + Add Action
            </button>
          </div>

          <div className="action-list">
            {agent.actions.length === 0 ? (
              <p style={{ color: '#6c757d' }}>No actions configured</p>
            ) : (
              agent.actions.map(action => (
                <div key={action.id} className="action-item">
                  <div className="action-header">
                    <div>
                      <div className="action-name">{action.name}</div>
                      <div className="action-type">Type: {action.type}</div>
                    </div>
                    <button className="btn-remove" onClick={() => removeAction(action.id)}>
                      ×
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="playground">
          <h3 className="playground-title">Test Agent</h3>

          <div className="test-input-group">
            <input
              type="text"
              className="form-input test-input"
              value={testInput}
              onChange={e => setTestInput(e.target.value)}
              placeholder="Enter test input..."
              onKeyPress={e => e.key === 'Enter' && handleTest()}
            />
            <button
              className="btn btn-primary"
              onClick={handleTest}
              disabled={testing || !testInput.trim()}
            >
              {testing ? 'Testing...' : 'Test'}
            </button>
          </div>

          {testResult && (
            <div className="test-result">
              <div className="test-result-header">
                <span className={`test-result-status ${testResult.success ? 'success' : 'error'}`}>
                  {testResult.success ? '✓ Success' : '✗ Error'}
                </span>
                <span className="test-result-meta">
                  {testResult.executionTime}ms
                </span>
              </div>

              <div className="test-result-output">
                {testResult.error || testResult.output}
              </div>

              {testResult.toolsUsed.length > 0 && (
                <div className="test-result-tools">
                  <div className="test-result-tools-title">Tools Used:</div>
                  <div className="test-result-tools-list">
                    {testResult.toolsUsed.map(tool => (
                      <span key={tool} className="tool-tag">{tool}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="builder-sidebar">
        <div className="section">
          <h3 className="section-title">Actions</h3>

          <div className="btn-group" style={{ flexDirection: 'column' }}>
            <button
              className="btn btn-primary"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Agent'}
            </button>

            <button
              className="btn btn-outline"
              onClick={() => navigate('/')}
            >
              Back to Dashboard
            </button>

            <button
              className="btn btn-danger"
              onClick={handleDelete}
            >
              Delete Agent
            </button>
          </div>
        </div>

        <div className="section">
          <h3 className="section-title">Agent Info</h3>
          <div style={{ fontSize: '0.85rem', color: '#6c757d' }}>
            <p style={{ marginBottom: '0.5rem' }}>
              <strong>Created:</strong><br />
              {new Date(agent.createdAt).toLocaleString()}
            </p>
            <p>
              <strong>Last Updated:</strong><br />
              {new Date(agent.updatedAt).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
