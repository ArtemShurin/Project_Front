import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { ChatProvider } from '../../app/providers/ChatProvider';

const renderSidebar = () =>
  render(
    <MemoryRouter>
      <ChatProvider>
        <Sidebar isOpen={true} onClose={() => {}} />
      </ChatProvider>
    </MemoryRouter>
  );

describe('Sidebar', () => {
  it('creates a new chat on button click', async () => {
    const user = userEvent.setup();
    renderSidebar();
    const btn = screen.getByText(/новый чат/i);
    await user.click(btn);
    expect(screen.getAllByText(/новый чат/i).length).toBeGreaterThan(1);
  });
});
