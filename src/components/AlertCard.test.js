import { render, screen, fireEvent } from '@testing-library/react';
import AlertCard from './AlertCard';
import { describe, it, expect } from 'vitest';
import React from 'react';

const mockAlert = {
    id: '1',
    properties: {
        event: 'Severe Thunderstorm Warning',
        areaDesc: 'Dallas, TX',
        severity: 'Severe',
        description: 'A severe thunderstorm is happening.',
        instruction: 'Stay indoors.',
        sent: '2023-10-27T10:00:00-05:00',
        expires: '2023-10-27T11:00:00-05:00',
    },
};

describe('AlertCard', () => {
    it('renders alert summary correctly', () => {
        render(<AlertCard alert={mockAlert} />);

        expect(screen.getByText('Severe Thunderstorm Warning')).toBeInTheDocument();
        expect(screen.getByText('Dallas, TX')).toBeInTheDocument();
        expect(screen.getByText('Severe')).toBeInTheDocument();
    });

    it('expands and collapses details on click', () => {
        render(<AlertCard alert={mockAlert} />);

        // Initially hidden
        expect(screen.queryByText('A severe thunderstorm is happening.')).not.toBeInTheDocument();

        // Click header to expand
        fireEvent.click(screen.getByText('Severe Thunderstorm Warning'));

        expect(screen.getByText('A severe thunderstorm is happening.')).toBeInTheDocument();
        expect(screen.getByText('Stay indoors.')).toBeInTheDocument();

        // Click again to collapse
        fireEvent.click(screen.getByText('Severe Thunderstorm Warning'));

        expect(screen.queryByText('A severe thunderstorm is happening.')).not.toBeInTheDocument();
    });

    it('applies correct severity class', () => {
        const { container } = render(<AlertCard alert={mockAlert} />);
        expect(container.firstChild).toHaveClass('alert-severe');
    });
});
