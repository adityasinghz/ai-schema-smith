'use client';
import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';
import { Box, Paper, CircularProgress, Typography } from '@mui/material';

interface MermaidChartProps {
    chart: string;
}

mermaid.initialize({
    startOnLoad: false,
    theme: 'dark',
    securityLevel: 'loose',
});

export default function MermaidChart({ chart }: MermaidChartProps) {
    const chartRef = useRef<HTMLDivElement>(null);
    const elementId = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
    const [isRendered, setIsRendered] = React.useState(false);
    const [renderError, setRenderError] = React.useState<string | null>(null);

    useEffect(() => {
        if (chart && chartRef.current) {
            setIsRendered(false);
            setRenderError(null);
            // Clear previous content
            chartRef.current.innerHTML = '';

            mermaid.render(elementId, chart).then((result) => {
                if (chartRef.current) {
                    chartRef.current.innerHTML = result.svg;
                    setIsRendered(true);
                }
            }).catch((error) => {
                console.error('Mermaid render error:', error);
                setRenderError(error.message);
                setIsRendered(true);
            });
        }
    }, [chart, elementId]);

    return (
        <Paper
            elevation={3}
            sx={{
                p: 2,
                width: '100%',
                overflowX: 'auto',
                bgcolor: 'background.paper',
                display: 'flex',
                justifyContent: 'center',
                minHeight: '400px',
                alignItems: 'center',
                position: 'relative'
            }}
        >
            {!isRendered && !renderError && (
                <Box sx={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                    <CircularProgress />
                    <Typography variant="body2" color="text.secondary">Rendering Diagram...</Typography>
                </Box>
            )}

            {renderError && (
                <div style={{ width: '100%', color: '#ff6b6b', padding: '20px', border: '1px solid #ff6b6b', borderRadius: '8px', background: 'rgba(255,107,107,0.1)' }}>
                    <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>Diagram Render Error</p>
                    <code style={{ display: 'block', whiteSpace: 'pre-wrap', marginBottom: '12px', fontSize: '0.85rem' }}>{renderError}</code>
                    <details>
                        <summary style={{ cursor: 'pointer', color: '#90caf9' }}>View Raw Mermaid Code</summary>
                        <pre style={{ marginTop: '8px', padding: '10px', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', overflowX: 'auto', fontSize: '0.8rem' }}>{chart}</pre>
                    </details>
                </div>
            )}

            <Box ref={chartRef} id={`container-${elementId}`} sx={{ width: '100%', opacity: isRendered && !renderError ? 1 : 0 }} />
        </Paper>
    );
}
