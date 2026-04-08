import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ticketService from '../services/ticketService';
import authService from '../services/authService';

export default function UserDashboard() {
  const [tickets, setTickets] = useState([]);
  const user = authService.getCurrentUser();
  const navigate = useNavigate();

  useEffect(() => {
    ticketService.getMyTickets().then(setTickets).catch(console.error);
  }, []);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl rounded-lg bg-white p-6 shadow-md">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">My Tickets</h1>
          <div>
             <Link to="/tickets/new" className="mr-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
               Create Ticket
             </Link>
             <button onClick={handleLogout} className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700">
               Logout
             </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 uppercase text-gray-700 border-b">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Priority</th>
                <th className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t) => (
                <tr key={t.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{t.title}</td>
                  <td className="px-6 py-4">{t.issueType}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${t.status === 'CLOSED' ? 'bg-red-100 text-red-800' : t.status === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{t.status}</span>
                  </td>
                  <td className="px-6 py-4">{t.priority}</td>
                  <td className="px-6 py-4">
                    <Link to={`/tickets/${t.id}`} className="font-medium text-blue-600 hover:underline">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {tickets.length === 0 && (
            <p className="mt-8 text-center text-gray-500">No tickets found. Create your first one!</p>
          )}
        </div>
      </div>
    </div>
  );
}
