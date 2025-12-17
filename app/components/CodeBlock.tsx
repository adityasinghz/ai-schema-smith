'use client';
import React from 'react';
import { Paper, Box } from '@mui/material';

interface CodeBlockProps {
    code: string;
    language?: string;
}

export default function CodeBlock({ code, language = 'sql' }: CodeBlockProps) {
    return (
        <Paper
            elevation={3}
            sx={{
                p: 3,
                bgcolor: '#0d1117',
                color: '#e6edf3',
                fontFamily: 'monospace',
                overflowX: 'auto',
                borderRadius: 2,
                border: '1px solid #30363d'
            }}
        >
            <Box component="pre" sx={{ m: 0 }}>
                <Box component="code">
                    {code}
                </Box>
            </Box>
        </Paper>
    );
}
