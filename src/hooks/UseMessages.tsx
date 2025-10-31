import { useCallback, useState } from "react"
import type { DeleteMessagesResponse } from "../models/deleteMessage.model"

export const useMessages = () => {
  const [messages, setMessages] = useState<DeleteMessagesResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const retrieveMessages = useCallback(async (form: unknown) => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetch('http://localhost:8000/delete_messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!result.ok) throw new Error("Errore nella richiesta")
      const data: DeleteMessagesResponse = await result.json()
      setMessages(data)
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError(String(err))
      }
    } finally {
      setLoading(false)
    }
  }, [])
  return { messages, loading, error, retrieveMessages }
}