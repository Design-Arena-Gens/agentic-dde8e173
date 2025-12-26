'use client'

import { useState, useEffect } from 'react'

interface Message {
  id: string
  from: string
  body: string
  timestamp: string
  type: 'incoming' | 'outgoing'
}

interface CustomerStats {
  totalMessages: number
  activeChats: number
  resolvedToday: number
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [stats, setStats] = useState<CustomerStats>({
    totalMessages: 0,
    activeChats: 0,
    resolvedToday: 0
  })
  const [selectedChat, setSelectedChat] = useState<string | null>(null)
  const [replyText, setReplyText] = useState('')
  const [autoReply, setAutoReply] = useState(true)

  useEffect(() => {
    // Simulate incoming messages
    const demoMessages: Message[] = [
      {
        id: '1',
        from: '+92 300 1234567',
        body: 'Salam! Mujhe apni order ki tracking chahiye',
        timestamp: new Date().toISOString(),
        type: 'incoming'
      },
      {
        id: '2',
        from: '+92 301 7654321',
        body: 'Product ki price kya hai?',
        timestamp: new Date().toISOString(),
        type: 'incoming'
      },
      {
        id: '3',
        from: '+92 321 9876543',
        body: 'COD available hai kya?',
        timestamp: new Date().toISOString(),
        type: 'incoming'
      }
    ]

    setMessages(demoMessages)
    setStats({
      totalMessages: 127,
      activeChats: 8,
      resolvedToday: 45
    })
  }, [])

  const handleSendReply = () => {
    if (!replyText.trim() || !selectedChat) return

    const newMessage: Message = {
      id: Date.now().toString(),
      from: 'You',
      body: replyText,
      timestamp: new Date().toISOString(),
      type: 'outgoing'
    }

    setMessages([...messages, newMessage])
    setReplyText('')
  }

  const quickReplies = [
    'Shukriya! Humari team aap ki madad karay gi',
    'Aap ka order process ho raha hai',
    'COD available hai hamaray paas',
    'Delivery 3-5 din mein hogi',
    'Return policy 7 din ki hai'
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <span className="text-4xl">💬</span>
                WhatsApp E-Commerce Support
              </h1>
              <p className="text-gray-600 mt-2">AI-powered customer support system</p>
            </div>
            <div className="flex gap-2 items-center">
              <span className="text-sm text-gray-600">Auto-Reply:</span>
              <button
                onClick={() => setAutoReply(!autoReply)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  autoReply
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-300 text-gray-700'
                }`}
              >
                {autoReply ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Messages</p>
                <p className="text-3xl font-bold text-blue-600">{stats.totalMessages}</p>
              </div>
              <span className="text-4xl">📨</span>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Chats</p>
                <p className="text-3xl font-bold text-green-600">{stats.activeChats}</p>
              </div>
              <span className="text-4xl">💬</span>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Resolved Today</p>
                <p className="text-3xl font-bold text-purple-600">{stats.resolvedToday}</p>
              </div>
              <span className="text-4xl">✅</span>
            </div>
          </div>
        </div>

        {/* Chat Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat List */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-4">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Customer Chats</h2>
            <div className="space-y-2">
              {messages.filter(m => m.type === 'incoming').map((msg) => (
                <div
                  key={msg.id}
                  onClick={() => setSelectedChat(msg.from)}
                  className={`p-4 rounded-lg cursor-pointer transition-all ${
                    selectedChat === msg.from
                      ? 'bg-green-100 border-2 border-green-500'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">👤</span>
                    <p className="font-semibold text-gray-800">{msg.from}</p>
                  </div>
                  <p className="text-sm text-gray-600 truncate">{msg.body}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(msg.timestamp).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Window */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-6">
            {selectedChat ? (
              <>
                <div className="border-b pb-4 mb-4">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <span className="text-2xl">👤</span>
                    {selectedChat}
                  </h2>
                </div>

                {/* Messages */}
                <div className="h-96 overflow-y-auto mb-4 space-y-3">
                  {messages
                    .filter(m => m.from === selectedChat || m.type === 'outgoing')
                    .map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.type === 'outgoing' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs px-4 py-2 rounded-lg ${
                            msg.type === 'outgoing'
                              ? 'bg-green-500 text-white'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          <p>{msg.body}</p>
                          <p className={`text-xs mt-1 ${
                            msg.type === 'outgoing' ? 'text-green-100' : 'text-gray-500'
                          }`}>
                            {new Date(msg.timestamp).toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>

                {/* Quick Replies */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2 font-semibold">Quick Replies:</p>
                  <div className="flex flex-wrap gap-2">
                    {quickReplies.map((reply, idx) => (
                      <button
                        key={idx}
                        onClick={() => setReplyText(reply)}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-all"
                      >
                        {reply}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reply Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendReply()}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <button
                    onClick={handleSendReply}
                    className="px-6 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-all"
                  >
                    Send 📤
                  </button>
                </div>
              </>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <span className="text-6xl mb-4 block">💬</span>
                  <p className="text-xl">Select a chat to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Features ✨</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <span className="text-3xl mb-2 block">🤖</span>
              <h3 className="font-bold text-gray-800">AI Auto-Reply</h3>
              <p className="text-sm text-gray-600">Automatic responses to common queries</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <span className="text-3xl mb-2 block">📦</span>
              <h3 className="font-bold text-gray-800">Order Tracking</h3>
              <p className="text-sm text-gray-600">Real-time order status updates</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <span className="text-3xl mb-2 block">💳</span>
              <h3 className="font-bold text-gray-800">Payment Support</h3>
              <p className="text-sm text-gray-600">COD, online payment queries</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <span className="text-3xl mb-2 block">📊</span>
              <h3 className="font-bold text-gray-800">Analytics</h3>
              <p className="text-sm text-gray-600">Customer interaction insights</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
