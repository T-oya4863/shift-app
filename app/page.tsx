'use client'

import { useState, useEffect } from 'react'

type ShiftData = {
  [user: string]: {
    [day: string]: string
  }
}

export default function Home() {
  const [name, setName] = useState('')
  const [role, setRole] = useState('staff')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const [selectedDay, setSelectedDay] = useState<string | null>(null)
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')

  const [allShifts, setAllShifts] = useState<ShiftData>({})

  // ▼ 今月の日付生成（1〜30）
  const days = Array.from({ length: 30 }, (_, i) => `${i + 1}`)

  // ▼ 読み込み
  useEffect(() => {
    const saved = localStorage.getItem('allShifts')
    if (saved) {
      setAllShifts(JSON.parse(saved))
    }
  }, [])

  // ▼ 保存
  useEffect(() => {
    localStorage.setItem('allShifts', JSON.stringify(allShifts))
  }, [allShifts])

  const handleLogin = () => {
    if (!name) {
      alert('名前を入力してください')
      return
    }
    setIsLoggedIn(true)
  }

  const handleSave = () => {
    if (!selectedDay) return

    const userShifts = allShifts[name] || {}

    const updated = {
      ...allShifts,
      [name]: {
        ...userShifts,
        [selectedDay]: `${startTime} - ${endTime}`,
      },
    }

    setAllShifts(updated)

    setSelectedDay(null)
    setStartTime('')
    setEndTime('')
  }

  // =========================
  // ▼ ログイン後
  // =========================
  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-100 p-4">
        <h1 className="text-xl font-bold mb-4">
          {name} さん（{role === 'admin' ? '管理者' : 'スタッフ'}）
        </h1>

        {/* ===== スタッフ画面 ===== */}
        {role === 'staff' ? (
          <>
            <div className="grid grid-cols-3 gap-2">
              {days.map((day) => (
                <div
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className="bg-white p-3 rounded shadow text-center cursor-pointer hover:bg-blue-50"
                >
                  <p className="font-bold">{day}日</p>
                  <p className="text-xs mt-1">
                    {allShifts[name]?.[day] || '未入力'}
                  </p>
                </div>
              ))}
            </div>

            {selectedDay && (
              <div className="mt-4 bg-white p-4 rounded shadow">
                <h2 className="font-bold mb-2">
                  {selectedDay}日のシフト入力
                </h2>

                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="border p-2 mr-2"
                />

                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="border p-2 mr-2"
                />

                <button
                  onClick={handleSave}
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                  保存
                </button>
              </div>
            )}
          </>
        ) : (
          // ===== 管理者画面 =====
          <div>
            <h2 className="text-lg font-bold mb-4">
              全スタッフのシフト一覧
            </h2>

            {Object.keys(allShifts).length === 0 && (
              <p>まだデータがありません</p>
            )}

            {Object.keys(allShifts).map((user) => (
              <div
                key={user}
                className="bg-white p-4 rounded shadow mb-4"
              >
                <h3 className="font-bold mb-2">{user}</h3>

                <div className="grid grid-cols-3 gap-2 text-sm">
                  {days.map((day) => (
                    <div key={day}>
                      {day}日：{allShifts[user]?.[day] || '-'}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={() => setIsLoggedIn(false)}
          className="mt-6 bg-gray-400 text-white px-4 py-2 rounded"
        >
          ログアウト
        </button>
      </div>
    )
  }

  // =========================
  // ▼ ログイン画面
  // =========================
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-center">
          シフト管理ログイン
        </h1>

        <input
          type="text"
          placeholder="名前を入力"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border p-2 rounded mb-6"
        >
          <option value="staff">スタッフ</option>
          <option value="admin">管理者</option>
        </select>

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          ログイン
        </button>
      </div>
    </div>
  )
}