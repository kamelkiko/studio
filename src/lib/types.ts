export type Session = {
  id: string;
  name: string;
  status: 'Connected' | 'Disconnected' | 'QR Scan Needed';
  lastActivity: string;
};

export type Message = {
  id: string;
  sessionId: string;
  to: string;
  text: string;
  status: 'Sent' | 'Delivered' | 'Read' | 'Failed';
  timestamp: string;
};
