import "./Messenger.module.css";

interface Message {
  id: string;
  text: string;
  sender: "customer" | "business";
  timestamp: string;
}

interface MessengerPanelProps {
  conversationId: string;
}

function MessengerPanel({ conversationId }: MessengerPanelProps) {
  // Later this will fetch messages from API based on conversationId
  const messages: Message[] = [
    {
      id: "1",
      text: "Hi! I need help with my AC",
      sender: "customer",
      timestamp: "10:30 AM",
    },
    {
      id: "2",
      text: "Sure! What seems to be the problem?",
      sender: "business",
      timestamp: "10:32 AM",
    },
  ];
  return (
    <div className="messenger">
      <div className="messages">
        <h3>
          Conversation:
          {conversationId}
        </h3>
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.sender}`}>
            <p>{msg.text}</p>
            <span>{msg.timestamp}</span>
          </div>
        ))}
      </div>
      <div className="input-area">
        <input type="text" placeholder="Type a message..." />
        <button>Send</button>
      </div>
    </div>
  );
}

export default MessengerPanel;
