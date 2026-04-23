import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InputArea } from './InputArea';

describe('InputArea', () => {
  it('send message', async () => {
    const onSend = vi.fn();

    render(<InputArea onSendMessage={onSend} isLoading={false} onStop={() => {}} />);

    const textarea = screen.getByPlaceholderText(/напишите/i);
    await userEvent.type(textarea, 'Hello');

    const btn = screen.getByRole('button');
    await userEvent.click(btn);

    expect(onSend).toHaveBeenCalledWith('Hello');
  });

  it('disabled when empty', () => {
    render(<InputArea onSendMessage={() => {}} isLoading={false} onStop={() => {}} />);

    expect(screen.getByRole('button')).toBeDisabled();
  });
});