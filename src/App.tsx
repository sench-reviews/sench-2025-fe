import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import InboxPage from "./pages/InboxPage/InboxPage";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/inbox/all" replace />} />
        {/* Inbox routes */}
        <Route path="/inbox/:filter" element={<InboxPage />} />
        <Route
          path="/inbox/:filter/conversation/:conversationId"
          element={<InboxPage />}
        />
      </Routes>
      <InboxPage />
    </>
  );
}

export default App;
