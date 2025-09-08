import React from 'react';
import { ThemeProvider } from 'styled-components';
import { theme } from '../src/assets/theme/theme';

// Wrap all stories with ThemeProvider
export const decorators = [
  (Story) => (
    <ThemeProvider theme={theme}>
      <div style={{ padding: 20 }}>
        <Story />
      </div>
    </ThemeProvider>
  ),
];
