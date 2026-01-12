import { useEffect, useRef, useState } from "react";
import Panel from "../../ui/Panel.jsx";

function createMockSocket({ onMessage, onClose, onOpen }) {
  let closed = false;
  const openDelay = setTimeout(() => {
    if (closed) return;
    onOpen();
  }, 300);

  const messageInterval = setInterval(() => {
    if (!closed) {
      onMessage({ data: `Server ping ${new Date().toLocaleTimeString()}` });
    }
  }, 3000);

  const disconnectTimer = setTimeout(() => {
    if (!closed) {
      closed = true;
      onClose();
    }
  }, 12000);

  return {
    send: message => {
      if (!closed) {
        onMessage({ data: `You: ${message}` });
      }
    },
    close: () => {
      if (!closed) {
        closed = true;
        onClose();
      }
    },
    cleanup: () => {
      clearTimeout(openDelay);
      clearTimeout(disconnectTimer);
      clearInterval(messageInterval);
    }
  };
}

export default function WebSocketChatDemo() {
  const [status, setStatus] = useState("disconnected");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const socketRef = useRef(null);
  const reconnectRef = useRef(null);

  const connect = () => {
    setStatus("connecting");
    const socket = createMockSocket({
      onOpen: () => setStatus("connected"),
      onMessage: event => setMessages(prev => [...prev, event.data]),
      onClose: () => {
        setStatus("reconnecting");
        reconnectRef.current = setTimeout(connect, 1000);
      }
    });
    socketRef.current = socket;
  };

  useEffect(() => {
    connect();
    return () => {
      socketRef.current?.close();
      socketRef.current?.cleanup();
      clearTimeout(reconnectRef.current);
    };
  }, []);

  const send = () => {
    if (!input.trim()) return;
    socketRef.current?.send(input.trim());
    setInput("");
  };

  return (
    <Panel
      title="23. WebSocket Chat"
      requirements={[
        "Connection status",
        "Mock or real WebSocket",
        "Simple reconnect"
      ]}
      onReset={() => {
        setMessages([]);
        setInput("");
      }}
    >
      <div className="demo-row">
        <span>Status: {status}</span>
        <button onClick={() => socketRef.current?.close()}>Disconnect</button>
      </div>
      <div className="card" style={{ maxHeight: 180, overflow: "auto" }}>
        {messages.map((msg, index) => (
          <div key={`${msg}-${index}`}>{msg}</div>
        ))}
      </div>
      <div className="demo-row">
        <input value={input} onChange={e => setInput(e.target.value)} />
        <button onClick={send}>Send</button>
      </div>
    </Panel>
  );
}
