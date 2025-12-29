import styles from "./ConversationList.module.css";
import { useNavigate } from "react-router-dom";

interface Conversation {
  id: string;
  customerName: string;
  lastMessage: string;
  unread: boolean;
}

interface ConversationListProps {
  filter: string;
  selectedId?: string;
}

function ConversationList({ filter, selectedId }: ConversationListProps) {
  const navigate = useNavigate();
  // This will come from API later
  const conversations: Conversation[] = [
    {
      id: "1",
      customerName: "Vaughn",
      lastMessage: "Thanks for the offer!",
      unread: true,
    },
    {
      id: "2",
      customerName: "Hunter",
      lastMessage: "Sounds good",
      unread: false,
    },
    {
      id: "3",
      customerName: "Abby",
      lastMessage: "Thanks for your payment",
      unread: false,
    },
  ];

  const handleConversationClick = (conversationId: string) => {
    // Update URL to include the conversation

    navigate(`/inbox/${filter}/conversation/${conversationId}`);
  };

  return (
    <div className="conversation-list">
      <h3>Filter: {filter}</h3>
      {conversations.map((c) => (
        <div
          key={c.id}
          onClick={() => handleConversationClick(c.id)}
          className={selectedId === c.id ? "selected" : ""}
        >
          <h4>{c.customerName}</h4>
          <p>{c.lastMessage}</p>
          {c.unread && <span className="unread-badge">•</span>}
        </div>
      ))}
    </div>
  );
}

export default ConversationList;
