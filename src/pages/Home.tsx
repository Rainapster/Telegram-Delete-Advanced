import { useState } from "react"
import { useMessages } from "../hooks/UseMessages"

const Home = () => {
  const [form, setForm] = useState({
    api_id: "",
    api_hash: "",
    chat_username: "",
    start_date: "",
    end_date: ""
  })
  const { messages, loading, error, retrieveMessages } = useMessages()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    retrieveMessages(form)
  }

  return (
    <div>
      <div>
        <h2>Delete Telegram Messages</h2>
        <form onSubmit={handleSubmit}>
          <input name="api_id" placeholder="API ID" value={form.api_id} onChange={handleChange} required style={inputStyle} />
          <input name="api_hash" placeholder="API Hash" value={form.api_hash} onChange={handleChange} required style={inputStyle} />
          <input name="chat_username" placeholder="Chat Username" value={form.chat_username} onChange={handleChange} required style={inputStyle} />
          <input name="start_date" type="date" value={form.start_date} onChange={handleChange} required style={inputStyle} />
          <input name="end_date" type="date" value={form.end_date} onChange={handleChange} required style={inputStyle} />
          <button type="submit" disabled={loading}  className="delete-btn"> 
            {loading ? "Deleting..." : "Delete"}
          </button>
        </form>
        {error && <p>{error}</p>}
        {messages && (
          <div>
            <p>Operation completed!</p>
            <p>Messages checked: <b>{messages.checked}</b></p>
            <p>Messages deleted: <b>{messages.delete}</b></p>
          </div>
        )}
      </div>
    </div>
  )
}

const inputStyle = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  fontSize: "16px",
  width: "100%"
}

export default Home