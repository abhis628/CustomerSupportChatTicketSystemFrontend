import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ticketService from '../services/ticketService';
import authService from '../services/authService';

export default function TicketDetail() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [message, setMessage] = useState('');
  const user = authService.getCurrentUser();

  useEffect(() => {
    loadTicket();
  }, [id]);

  const loadTicket = () => {
    ticketService.getTicket(id).then(setTicket).catch(console.error);
  };

  const handleReply = async (e) => {
    e.preventDefault();
    if (!message) return;
    try {
      await ticketService.replyToTicket(id, message);
      setMessage('');
      loadTicket();
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (status) => {
    try {
      await ticketService.updateStatus(id, status);
      loadTicket();
    } catch (err) {
      console.error(err);
    }
  };

  if (!ticket) return <div className="p-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="mb-4 inline-block text-blue-600 hover:underline">&larr; Back to Dashboard</Link>
        <div className="mb-6 rounded-lg bg-white p-6 shadow-md">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h1 className="text-2xl font-bold">{ticket.title}</h1>
              <p className="text-sm text-gray-500">
                Type: {ticket.issueType} | Priority: {ticket.priority} | User ID: {ticket.userId}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${ticket.status === 'CLOSED' ? 'bg-red-100 text-red-800' : ticket.status === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                {ticket.status}
              </span>
              {user.role === 'ADMIN' && ticket.status !== 'CLOSED' && (
                <button onClick={() => updateStatus('CLOSED')} className="rounded bg-gray-800 px-3 py-1 text-white hover:bg-black">
                  Close Ticket
                </button>
              )}
            </div>
          </div>
          
          <div className="my-6 space-y-4">
            {ticket.messages && ticket.messages.map((m, idx) => {
              const isMe = m.senderRole === user.role;
              return (
                <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-md rounded-lg p-3 ${isMe ? 'bg-blue-100 text-right' : 'bg-gray-100 text-left'}`}>
                    <p className="text-sm text-gray-900">{m.message}</p>
                    <span className="text-xs text-gray-500">{new Date(m.timestamp).toLocaleString()} ({m.senderRole})</span>
                  </div>
                </div>
              );
            })}
            {(!ticket.messages || ticket.messages.length === 0) && (
              <p className="text-center text-gray-500">No messages yet.</p>
            )}
          </div>

          {ticket.status !== 'CLOSED' && (
            <form onSubmit={handleReply} className="mt-4 border-t pt-4">
              <textarea
                className="w-full rounded border p-3 focus:border-blue-500 focus:outline-none"
                rows="3"
                placeholder="Type your reply here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <div className="mt-2 text-right">
                <button type="submit" className="rounded bg-blue-600 px-6 py-2 text-white hover:bg-blue-700">Send Reply</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
