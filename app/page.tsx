'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Tabs,
  Tab,
  CircularProgress,
  Fade,
  Alert
} from '@mui/material';
import { Send, Database, Server, Code } from 'lucide-react';
import MermaidChart from './components/MermaidChart';
import CodeBlock from './components/CodeBlock';

interface ArchitectResponse {
  mermaidEr: string;
  mermaidArch: string;
  sql: string;
  explanation: string;
}

export default function Home() {
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ArchitectResponse | null>(null);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState(0);

  const handleGenerate = async () => {
    if (!idea.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/architect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate design');
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box sx={{ mb: 8, textAlign: 'center' }}>
        <Typography variant="h1" gutterBottom sx={{
          background: 'linear-gradient(45deg, #90caf9 30%, #ce93d8 90%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          mb: 2
        }}>
          Schema-Smith
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 6, fontWeight: 300 }}>
          The Instant System Architect. From Idea to Production-Ready Design in Seconds.
        </Typography>

        <Paper
          elevation={0}
          sx={{
            p: 4,
            maxWidth: 800,
            mx: 'auto',
            bgcolor: 'rgba(22, 27, 34, 0.8)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(48, 54, 61, 0.5)'
          }}
        >
          <TextField
            fullWidth
            multiline
            rows={3}
            variant="outlined"
            placeholder="Describe your system (e.g., 'A ride-sharing app like Uber with drivers, passengers, and real-time tracking')"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            sx={{ mb: 3 }}
            InputProps={{
              sx: { fontSize: '1.1rem' }
            }}
          />
          <Button
            variant="contained"
            size="large"
            endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Send size={20} />}
            onClick={handleGenerate}
            disabled={loading || !idea.trim()}
            sx={{
              px: 6,
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 600,
              background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
              boxShadow: '0 3px 5px 2px rgba(33, 203, 243, .3)',
            }}
          >
            {loading ? 'Architecting...' : 'Generate System'}
          </Button>
        </Paper>
      </Box>

      {error && (
        <Fade in>
          <Alert severity="error" sx={{ maxWidth: 800, mx: 'auto', mb: 4 }}>
            {error}
          </Alert>
        </Fade>
      )}

      {result && (
        <Fade in timeout={800}>
          <Box>
            <Paper sx={{ mb: 4, p: 3, bgcolor: '#161b22', border: '1px solid #30363d' }}>
              <Typography variant="h6" color="primary" gutterBottom>Architect's Summary</Typography>
              <Typography color="text.secondary">{result.explanation}</Typography>
            </Paper>

            <Paper sx={{ bgcolor: 'transparent', boxShadow: 'none' }}>
              <Tabs
                value={activeTab}
                onChange={(_, v) => setActiveTab(v)}
                centered
                sx={{ mb: 4 }}
                textColor="primary"
                indicatorColor="primary"
              >
                <Tab icon={<Database size={20} />} label="Database Schema" iconPosition="start" />
                <Tab icon={<Code size={20} />} label="SQL Scripts" iconPosition="start" />
                <Tab icon={<Server size={20} />} label="Infrastructure" iconPosition="start" />
              </Tabs>

              <Box sx={{ minHeight: 500 }}>
                {activeTab === 0 && (
                  <Box>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Database size={20} /> Entity Relationship Diagram
                    </Typography>
                    <MermaidChart chart={result.mermaidEr} />
                  </Box>
                )}
                {activeTab === 1 && (
                  <Box>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Code size={20} /> PostgreSQL Schema
                    </Typography>
                    <CodeBlock code={result.sql} language="sql" />
                  </Box>
                )}
                {activeTab === 2 && (
                  <Box>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Server size={20} /> Cloud Architecture
                    </Typography>
                    <MermaidChart chart={result.mermaidArch} />
                  </Box>
                )}
              </Box>
            </Paper>
          </Box>
        </Fade>
      )}
    </Container>
  );
}
