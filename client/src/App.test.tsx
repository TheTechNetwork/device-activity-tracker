import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App, { socket } from './App';

// Drive the app through its own socket without opening a connection.
const receive = (event: string, ...args: unknown[]) =>
    act(() => {
        socket.listeners(event).forEach(listener => listener(...args));
    });

beforeEach(() => {
    vi.spyOn(socket, 'connect').mockReturnValue(socket);
});

afterEach(() => {
    vi.restoreAllMocks();
});

test('shows the login screen while no platform is linked', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Activity Tracker' })).toBeInTheDocument();
    expect(screen.getByText('Disconnected')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Connect WhatsApp' })).toBeInTheDocument();
});

test('follows the server connection', () => {
    render(<App />);
    receive('connect');
    expect(screen.getByText('Server Connected')).toBeInTheDocument();
    receive('connection-open');
    expect(screen.queryByRole('heading', { name: 'Connect WhatsApp' })).not.toBeInTheDocument();
});
