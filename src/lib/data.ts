import type { Session, Message } from './types';

export const mockSessions: Session[] = [
  {
    id: 'session-1',
    name: 'Marketing Campaign',
    status: 'Connected',
    lastActivity: '2 minutes ago',
  },
  {
    id: 'session-2',
    name: 'Support Channel',
    status: 'Disconnected',
    lastActivity: '1 hour ago',
  },
  {
    id: 'session-3',
    name: 'Personal Use',
    status: 'QR Scan Needed',
    lastActivity: '5 hours ago',
  },
  {
    id: 'session-4',
    name: 'Dev Team Alerts',
    status: 'Connected',
    lastActivity: '30 seconds ago',
  },
];

export const mockMessages: Message[] = [
  {
    id: 'msg-1',
    sessionId: 'session-1',
    to: '+12345678901',
    text: 'Hello! This is a marketing message about our new product.',
    status: 'Delivered',
    timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
  },
  {
    id: 'msg-2',
    sessionId: 'session-4',
    to: '+19876543210',
    text: '[ALERT] Server CPU is at 95%.',
    status: 'Read',
    timestamp: new Date(Date.now() - 30 * 1000).toISOString(),
  },
  {
    id: 'msg-3',
    sessionId: 'session-1',
    to: '+11223344556',
    text: 'Follow up on our latest offer. Are you interested?',
    status: 'Sent',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  },
  {
    id: 'msg-4',
    sessionId: 'session-2',
    to: '+15556667777',
    text: 'Could you please confirm your ticket number?',
    status: 'Failed',
    timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'msg-5',
    sessionId: 'session-4',
    to: '+19876543210',
    text: '[RESOLVED] Server CPU back to normal.',
    status: 'Delivered',
    timestamp: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
  },
];

export const analyticsData = {
    totalMessages: 1420,
    activeSessions: 2,
    deliveryRate: 98.5,
    messagesSentData: [
        { name: 'Mon', total: Math.floor(Math.random() * 200) + 50 },
        { name: 'Tue', total: Math.floor(Math.random() * 200) + 100 },
        { name: 'Wed', total: Math.floor(Math.random() * 200) + 150 },
        { name: 'Thu', total: Math.floor(Math.random() * 200) + 120 },
        { name: 'Fri', total: Math.floor(Math.random() * 200) + 200 },
        { name: 'Sat', total: Math.floor(Math.random() * 200) + 250 },
        { name: 'Sun', total: Math.floor(Math.random() * 200) + 180 },
    ]
}
