"use client";

import { useEffect, useRef, useState } from "react";
import "./chat.css";

export default  function ChatPage() {
    const [messages, setMessages] = useState([ { id: 1, sender: "", text: "" }]);
    const [wsOpen, setWsOpen] = useState(false);
    const [input, setInput] = useState("");

    const ws = useRef<WebSocket | null>(null);

    useEffect(() => {
        ws.current = new WebSocket("wss://ws.postman-echo.com/raw")

        ws.current.onopen = () => {
            setWsOpen(true)
        }

        ws.current.onmessage = (event) => {
            if (event.data === "echo.websocket.events sponsored by Lob.com") return;

            const Msg = {
                id: Date.now(),
                sender: "bot",
                text: event.data,
            }

            setMessages((prev) => [...prev, Msg]);
        }

        ws.current.onerror = (err) => {
            setWsOpen(true)
            console.error("WS Error:", err);
        };

        return () => ws.current?.close();
    }, []);

    const sendMessage = () => {
        if (!input.trim() || !ws.current) return;

        const userMsg = {
            id: Date.now(),
            sender: "user",
            text: input,
        };

        setMessages((prev) => [...prev, userMsg]);
        ws.current.send(input);

        setInput("");
    };

    return (
        <div className="chat-container">
            <div className="chat-header">
                <p>Ассистент</p>
                <span  style={{
                    color: wsOpen ? "#00C853" : "red", fontSize: "12px", fontWeight: "400",
                }}>{wsOpen ? "Online" : "Offline"}</span>
            </div>

            <div className="chat-messages">
                {messages.map((msg) => (
                    <div key={msg.id} className={`message ${msg.sender}`}>
                        {msg.text}
                    </div>
                ))}
            </div>

            <div className="chat-input">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Введите сообщение..."
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <button onClick={sendMessage}>Отправить</button>
            </div>
        </div>
    );
}