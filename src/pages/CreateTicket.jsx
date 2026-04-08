import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ticketService from '../services/ticketService';

export default function CreateTicket() {
  const [title, setTitle] = useState('');
  const [issueType, setIssueType] = useState('TECHNICAL');
  const [priority, setPriority] = useState('MEDIUM');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await ticketService.createTicket(title, issueType, priority);
      navigate('/');
    } catch (err) {
      console.error('Failed to create ticket', err);
      // handled locally for simplification
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-8">
      <div className="w-full max-w-lg rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-6 text-2xl font-bold text-gray-800">Create New Ticket</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Subject / Title</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 w-full rounded border p-2" required />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Issue Type</label>
            <select value={issueType} onChange={e => setIssueType(e.target.value)} className="mt-1 w-full rounded border p-2 bg-white">
              <option value="PAYMENT">Payment</option>
              <option value="TECHNICAL">Technical</option>
              <option value="ACCOUNT">Account</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700">Priority</label>
            <select value={priority} onChange={e => setPriority(e.target.value)} className="mt-1 w-full rounded border p-2 bg-white">
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => navigate('/')} className="rounded bg-gray-300 px-4 py-2 hover:bg-gray-400">Cancel</button>
            <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}
