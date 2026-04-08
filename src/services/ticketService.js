import api from './api';

const createTicket = (title, issueType, priority) => {
  return api.post('/tickets', { title, issueType, priority }).then(res => res.data);
};

const getMyTickets = () => {
  return api.get('/tickets/my').then(res => res.data);
};

const getAllTickets = () => {
  return api.get('/tickets/all').then(res => res.data);
};

const getTicket = (id) => {
  return api.get(`/tickets/${id}`).then(res => res.data);
};

const replyToTicket = (id, message) => {
  return api.post(`/tickets/${id}/reply`, { message }).then(res => res.data);
};

const updateStatus = (id, status) => {
  return api.patch(`/tickets/${id}/status?status=${status}`).then(res => res.data);
};

const ticketService = {
  createTicket,
  getMyTickets,
  getAllTickets,
  getTicket,
  replyToTicket,
  updateStatus
};

export default ticketService;
