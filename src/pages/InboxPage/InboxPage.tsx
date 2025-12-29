import styles from "./InboxPage.module.css";
import { useParams } from "react-router-dom";
import InboxMenu from "../../components/InboxMenu/InboxMenu";
import ConversationList from "../../components/ConversationList/ConversationList";
import MessengerPanel from "../../components/MessengerPanel/MessengerPanel";
function InboxPage() {
  const { filter, conversationId } = useParams();
  console.log("Current filter", filter);
  console.log("Selected conversation", conversationId);

  return (
    <div className="inbox-layout">
      <InboxMenu currentFilter={filter || "all"} />
      <ConversationList filter={filter || "all"} selectedId={conversationId} />
      {conversationId && <MessengerPanel conversationId={conversationId} />}
    </div>
  );
}

export default InboxPage;
