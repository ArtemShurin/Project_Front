import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Message } from './Message';

describe('Message', () => {
  it('user variant renders text', () => {
    render(<Message variant="user" sender="You" content="Hi" />);
    expect(screen.getByText('Hi')).toBeInTheDocument();
  });

  it('assistant has copy button on hover', async () => {
    const user = userEvent.setup();
    render(<Message variant="assistant" sender="Bot" content="Hello" />);
    const container = screen.getByText('Hello').closest('div[class*="messageContainer"]') as HTMLElement;
    await user.hover(container);
    expect(screen.getByTitle('Копировать')).toBeInTheDocument();
  });
});
