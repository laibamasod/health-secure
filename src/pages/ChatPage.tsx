import React, { useState, useRef, useEffect } from 'react';
import MedicalHeader from '@/components/MedicalHeader';
import { useForm, SubmitHandler } from 'react-hook-form';

interface User {
  id: number;
  name: string;
}

interface Message {
  id: number;
  senderId: number;
  text: string;
  timestamp: string;
}

const CURRENT_USER_ID = 1;
const DUMMY_USERS: User[] = [
  { id: 2, name: 'Alice' },
  { id: 3, name: 'Bob' },
  { id: 4, name: 'Charlie' },
];

const DUMMY_MESSAGES: Message[] = [
  { id: 1, senderId: 2, text: 'Hi there!', timestamp: '2024-06-01T10:00:00Z' },
  { id: 2, senderId: 1, text: 'Hello Alice!', timestamp: '2024-06-01T10:01:00Z' },
  { id: 3, senderId: 2, text: 'How are you?', timestamp: '2024-06-01T10:02:00Z' },
  { id: 4, senderId: 1, text: 'I am good, thanks!', timestamp: '2024-06-01T10:03:00Z' },
  { id: 5, senderId: 2, text: 'Great to hear!', timestamp: '2024-06-01T10:04:00Z' },
  { id: 5, senderId: 2, text: 'Great to hear!', timestamp: '2024-06-01T10:04:00Z' },
  { id: 5, senderId: 2, text: 'Great to hear!', timestamp: '2024-06-01T10:04:00Z' },
  { id: 5, senderId: 2, text: 'Great to hear!', timestamp: '2024-06-01T10:04:00Z' },
  { id: 5, senderId: 2, text: 'Great to hear!', timestamp: '2024-06-01T10:04:00Z' },
  { id: 5, senderId: 2, text: 'Great to hear!', timestamp: '2024-06-01T10:04:00Z' },
  { id: 5, senderId: 2, text: 'Great to hear!', timestamp: '2024-06-01T10:04:00Z' },
  { id: 5, senderId: 2, text: 'Great to hear!', timestamp: '2024-06-01T10:04:00Z' },
];

interface UserListSidebarProps {
  users: User[];
  selectedUserId: number | null;
  onSelect: (user: User) => void;
}

const HEADER_HEIGHT = 64; // px, adjust if your MedicalHeader is a different height

const UserListSidebar: React.FC<UserListSidebarProps> = ({ users, selectedUserId, onSelect }) => (
  <aside
    className="w-64 border-r border-gray-200 bg-white h-full overflow-y-auto"
    style={{ maxHeight: `calc(100vh - ${HEADER_HEIGHT}px)` }}
  >
    <h3 className="text-lg font-semibold mb-4 p-4 pb-0">Users</h3>
    <ul className="space-y-2 p-4 pt-2">
      {users.map((user) => (
        <li key={user.id}>
          <button
            className={`w-full text-left px-3 py-2 rounded transition-colors ${
              user.id === selectedUserId ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
            }`}
            onClick={() => onSelect(user)}
          >
            {user.name}
          </button>
        </li>
      ))}
    </ul>
  </aside>
);

const Placeholder: React.FC = () => (
  <div className="flex items-center justify-center h-full text-gray-400">
    Select a user to start chatting
  </div>
);

interface ChatScreenProps {
  user: User;
}

interface ChatFormInput {
  message: string;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ user }) => {
  // Show only messages between CURRENT_USER_ID and selected user
  const messages = DUMMY_MESSAGES.filter(
    (msg) =>
      (msg.senderId === user.id && user.id !== CURRENT_USER_ID) ||
      (msg.senderId === CURRENT_USER_ID && user.id !== CURRENT_USER_ID)
  );
  const { register, handleSubmit, reset } = useForm<ChatFormInput>();
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);

  // Scroll to bottom on mount or when messages change
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const onSubmit: SubmitHandler<ChatFormInput> = (data) => {
    // For now, just reset the input (no real send)
    reset();
  };

  return (
    <div className="flex flex-col h-full">
      <div className="border-b px-6 py-4 bg-white">
        <h2 className="text-xl font-bold">Chat with {user.name}</h2>
      </div>
      <div
        className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-gray-50"
        ref={messagesContainerRef}
        style={{ minHeight: 0 }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.senderId === CURRENT_USER_ID ? 'justify-end' : 'justify-start'} mb-2`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg shadow text-sm ${
                msg.senderId === CURRENT_USER_ID
                  ? 'bg-blue-500 text-white'
                  : 'bg-white border text-gray-800'
              }`}
            >
              <div>{msg.text}</div>
              <div className="text-xs text-gray-400 mt-1 text-right">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="border-t bg-white px-4 py-3 flex gap-2 items-center"
        style={{ minHeight: '64px' }}
      >
        <input
          {...register('message', { required: true })}
          className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
          placeholder="Type your message..."
          autoComplete="off"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  );
};

const ChatPage: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Fixed header on top */}
      <div className="fixed top-0 left-0 w-full z-30">
        <MedicalHeader />
      </div>
      {/* Main content below header */}
      <div
        className="flex w-full absolute left-0"
        style={{ top: `${HEADER_HEIGHT}px`, height: `calc(100vh - ${HEADER_HEIGHT}px)` }}
      >
        <UserListSidebar
          users={DUMMY_USERS}
          selectedUserId={selectedUser?.id ?? null}
          onSelect={setSelectedUser}
        />
        <main className="flex-1 min-w-0 h-full">
          {selectedUser ? (
            <ChatScreen key={selectedUser.id} user={selectedUser} />
          ) : (
            <Placeholder />
          )}
        </main>
      </div>
    </div>
  );
};

export default ChatPage; 