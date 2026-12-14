// @vitest-environment jsdom

import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import App from './App'

test('renders links to all four pages in the main navigation', () => {
    render(
        <MemoryRouter
            initialEntries={['/approvals']}
            future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
            <App />
        </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Task Board' }).getAttribute('href')).toBe('/')
    expect(screen.getByRole('link', { name: 'Approvals' }).getAttribute('href')).toBe('/approvals')
    expect(screen.getByRole('link', { name: 'Execution' }).getAttribute('href')).toBe('/execution')
    expect(screen.getByRole('link', { name: 'Evidence' }).getAttribute('href')).toBe('/evidence')
})