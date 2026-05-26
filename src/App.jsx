/**
 * App.jsx — Tailwind版
 *
 * Figma自動生成フロー:
 *   Figma (fileKey: 77neMCTDR7RInfWKmqY3xe)
 *     ↓ MCP get_design_context
 *   設計トークン (src/tokens.js)
 *     ↓ Tailwind theme.extend (tailwind.config.js)
 *   JSX + Tailwindクラス（このファイル）
 *     ↓ レンダリング
 *   UIビュー
 *
 * ファイル構成方針（B案：単一ファイル維持）:
 *   ── 1. 共通部品 ──   どの画面からも使える小さな部品（Sidebar / 検索バー / ボタン類 / NoteCard など）
 *   ── 2. Home画面 ──   ノート一覧 + フィルタ（現状の画面）
 *   ── 3. Post画面 ──   投稿画面（スタブ。Figmaから取り込み次第ここに実装）
 *   ── 4. App ──        画面切替（useStateでhome/post/yearを切り替える親）
 */

import { useState } from 'react'
import { componentStructure } from './tokens'

//共通部品
// 検索アイコン（SearchBarで使用）
const SearchIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" strokeLinecap="round" />
  </svg>
)

// Figmaで設計したUI構造をコード上で再現するための定数（Home画面のデータソース）
const FIGMA_STRUCTURE = {
  sidebar: componentStructure.sidebar,
  grades: ['学部1年', '学部2年', '学部3年', '学部4年', '修士1年', '修士2年'],
  courses: ['情報システムコース', '情報デザインコース', '複雑系コース', '知能システムコース'],
  classes: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'],
  notes: [
    { id: 1, tag: 'ABCDクラス', title: 'オペレーションズリサーチ', year: '前期' },
    { id: 2, tag: 'EFGクラス', title: '授業名', year: '前期' },
    { id: 3, tag: 'JKLクラス', title: '授業名', year: '前期' },
    { id: 4, tag: '', title: '授業名', year: '前期' },
    { id: 5, tag: '', title: '授業名', year: '前期' },
    { id: 6, tag: '', title: '授業名', year: '前期' },
  ],
}

// 検索バー（HomeでもPostでも使う想定の共通部品）
function SearchBar({ placeholder = '検索する' }) {
  return (
    <div className="relative mb-6 max-w-md">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
        <SearchIcon className="w-4 h-4" />
      </span>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full h-[47px] pl-10 pr-4 rounded-full bg-gray-50 border border-gray-200 text-base text-gray-900 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
      />
    </div>
  )
}

// フィルターボタン（単体）
function FilterButton({ active, onClick, children, className = '' }) {
  const base =
    'h-7 px-3 rounded-full text-sm border transition-colors'
  const state = active
    ? 'bg-purple-500 border-purple-500 text-white'
    : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50 hover:border-gray-400'
  return (
    <button type="button" onClick={onClick} className={`${base} ${state} ${className}`}>
      {children}
    </button>
  )
}

// フィルターボタンのグループ（学年・コースで使用）
function FilterButtonGroup({ label, items, selectedItems, onToggle }) {
  return (
    <div className="mb-6">
      <p className="font-bold text-sm mb-2 text-gray-900">{label}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <FilterButton
            key={item}
            active={selectedItems.includes(item)}
            onClick={() => onToggle(item)}
          >
            {item}
          </FilterButton>
        ))}
      </div>
    </div>
  )
}

// クラス選択ボタン（クラスは多いので小さめサイズ）
function ClassButtonGroup({ items, selectedItems, onToggle }) {
  return (
    <div>
      <p className="font-bold text-sm mb-2 text-gray-900">クラス</p>
      <div className="flex flex-wrap gap-2">
        {items.map((c) => {
          const active = selectedItems.includes(c)
          const state = active
            ? 'bg-purple-500 border-purple-500 text-white'
            : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
          return (
            <button
              key={c}
              type="button"
              onClick={() => onToggle(c)}
              className={`w-[42px] h-[23px] rounded-full border text-md transition-colors ${state}`}
            >
              {c}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ノートカード（Home画面のノート一覧で使用）
function NoteCard({ note, onClick }) {
  return (
    <button type="button" onClick={onClick} className="flex items-center gap-3 p-2 rounded-md bg-gray-50 hover:bg-gray-100 hover:shadow-md cursor-pointer transition-all text-left">
      <div
        className="bg-gray-300 rounded-md shrink-0"
        style={{
          width: componentStructure.noteCard.thumbnailWidth,
          height: componentStructure.noteCard.thumbnailHeight,
        }}
      />
      <div className="flex-1 min-w-0">
        {note.tag && <p className="text-xs text-gray-600">{note.tag}</p>}
        <p className="font-bold truncate text-gray-900">{note.title}</p>
        <p className="text-xs text-gray-500 text-right">{note.year}</p>
      </div>
    </button>
  )
}

// 年度リスト（新しい順に上から表示：2026 → 2016）
const YEARS = Array.from({ length: 11 }, (_, i) => 2026 - i)

const LESSON_SESSIONS = [
  {
    id: 1,
    title: '第1回 ガイダンス',
    notes: [
      { id: '1-a', author: 'mika', text: '評価方法と課題提出の流れを整理しました。', likes: 124, date: '5分前' },
      { id: '1-b', author: 'ren', text: '授業全体で使うキーワードをまとめています。', likes: 82, date: '18分前' },
    ],
  },
  {
    id: 2,
    title: '第2回 基礎概念',
    notes: [
      { id: '2-a', author: 'sora', text: '講義内の例題を図で追えるようにしました。', likes: 96, date: '22分前' },
      { id: '2-b', author: 'yui', text: '小テスト前に見直すポイントだけ抜粋。', likes: 65, date: '1時間前' },
    ],
  },
  {
    id: 3,
    title: '第3回 演習',
    notes: [
      { id: '3-a', author: 'kai', text: '演習問題の解き方とつまずきやすい箇所。', likes: 141, date: '2時間前' },
      { id: '3-b', author: 'aya', text: '板書の補足と参考リンクのメモです。', likes: 73, date: '3時間前' },
    ],
  },
]

// サイドバー（共通：全画面に常駐）
//   - Home/Post : クリックで画面切替（onNavigate）
//   - Year      : クリックで右隣のYearパネルをトグル開閉（onToggleYear）
//                 2026→2016で並ぶ。
//   props:
function Sidebar({
  currentPage,// 'Home' | 'Post'
  onNavigate,//画面切り替えスイッチ
  isYearOpen,// Yearパネルの開閉状態を表す真偽値
  onToggleYear,// Yearパネルの開閉を切り替える関数
  selectedYear,// 現在選択中の年度（例: 2026）
  onSelectYear,// 年度を切り替える関数（引数に新しい年度を渡す）
}) {
  return (
    <div className="flex">
      {/* アイコン列（常時表示の細い帯） */}
      <aside
        className="border-r border-gray-200 py-6 px-2"
        style={{ width: componentStructure.sidebar.width }}
      >
        <div className="flex flex-col items-center gap-8">
          <div className="w-8 h-8 bg-purple-400 rounded-md" />
          {componentStructure.sidebar.items.map((item) => {
            // Yearだけは「画面切替」ではなく「パネル開閉」なので分岐
            const isYear = item === 'Year'
            const active = isYear ? isYearOpen : currentPage === item

            const handleClick = () => {
              if (isYear) {
                onToggleYear()
              } else {
                onNavigate(item)
              }
            }

            return (
              <button
                key={item}
                type="button"
                onClick={handleClick}
                className="flex flex-col items-center gap-1 focus:outline-none"
              >
                <div
                  className={`w-6 h-6 border rounded-sm transition-colors ${
                    active ? 'bg-purple-500 border-purple-500' : 'border-gray-400'
                  }`}
                />
                <span className={`text-xs ${active ? 'text-purple-600 font-bold' : 'text-gray-900'}`}>
                  {item}
                </span>
              </button>
            )
          })}
        </div>
      </aside>


      {isYearOpen && (
        <aside
          className="relative border-r border-gray-200 bg-white font-normal text-[14px]"
          style={{ width: '242px', height: '1446px' }}
        >
          {/* タイトル「年度別」 — 絶対座標(7, 23) / 72×29 / 24px */}
          <h2
            className="absolute text-gray-900 font-normal leading-none"
            style={{ left: '7px', top: '23px', width: '72px', height: '29px', fontSize: '24px' }}
          >
            年度別
          </h2>


          <button
            type="button"
            onClick={onToggleYear}
            aria-label="年度パネルを閉じる"
            className="absolute flex items-center justify-center text-gray-600 hover:text-gray-900 focus:outline-none"
            style={{ left: '185px', top: '12px', width: '50px', height: '50px', fontSize: '24px' }}
          >
            ✕
          </button>


          {YEARS.map((y, index) => {
            const active = selectedYear === y
            const state = active
              ? 'bg-purple-500 border-purple-500 text-white'
              : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
            return (
              <button
                key={y}
                type="button"
                onClick={() => onSelectYear(y)}
                className={`absolute rounded-full border transition-colors ${state}`}
                style={{
                  left: '60px',
                  top: `${190 + index * 39}px`,
                  width: '102px',
                  height: '17px',
                  fontSize: '14px',
                }}
              >
                {y}
              </button>
            )
          })}
        </aside>
      )}
    </div>
  )
}
//Home画面
// 役割: 投稿されたノートを学年・コース・クラスで絞り込んで閲覧する画面
// 構成: 検索バー → 学年フィルタ → コースフィルタ → クラスフィルタ → ノート一覧
function Home({ postedNotes, canSortByLikes, archivedSessions, onOpenPost, onUnlockArchive }) {
  // フィルタの選択状態（Home画面に閉じたstate）
  const [selectedGrades, setSelectedGrades] = useState([])
  const [selectedCourses, setSelectedCourses] = useState([])
  const [selectedClasses, setSelectedClasses] = useState([])
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [sortBySession, setSortBySession] = useState({})

  // 選択トグル：すでに含まれていれば外し、なければ追加する
  const toggleFilter = (state, setter, item) => {
    if (state.includes(item)) {
      setter(state.filter((s) => s !== item))
    } else {
      setter([...state, item])
    }
  }

  const getSessionNotes = (session) => {
    const notes = [
      ...postedNotes.filter((note) => note.sessionId === session.id),
      ...session.notes,
    ]

    if (sortBySession[session.id] === 'likes') {
      return [...notes].sort((a, b) => b.likes - a.likes)
    }

    return notes
  }

  return (
    <main className="flex-1 p-8 overflow-y-auto">
      {/* 検索バー */}
      <SearchBar />

      {/* 学年フィルタ */}
      <FilterButtonGroup
        label="学年"
        items={FIGMA_STRUCTURE.grades}
        selectedItems={selectedGrades}
        onToggle={(item) => toggleFilter(selectedGrades, setSelectedGrades, item)}
      />

      {/* コース/領域フィルタ */}
      <FilterButtonGroup
        label="コース/領域"
        items={FIGMA_STRUCTURE.courses}
        selectedItems={selectedCourses}
        onToggle={(item) => toggleFilter(selectedCourses, setSelectedCourses, item)}
      />

      {/* クラスフィルタ */}
      <ClassButtonGroup
        items={FIGMA_STRUCTURE.classes}
        selectedItems={selectedClasses}
        onToggle={(item) => toggleFilter(selectedClasses, setSelectedClasses, item)}
      />

      {/* 投稿されたノート一覧 */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {FIGMA_STRUCTURE.notes.map((note) => (
          <NoteCard key={note.id} note={note} onClick={() => setSelectedLesson(note)} />
        ))}
      </div>

      {selectedLesson && (
        <section className="mt-10 border-t border-gray-200 pt-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm text-gray-500">{selectedLesson.tag || '共通クラス'} / {selectedLesson.year}</p>
              <h1 className="text-2xl font-bold text-gray-900 mt-1">{selectedLesson.title}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
                授業概要、評価方法、各回の重要ポイントをまとめて確認できます。投稿ノートは初期状態では新着順で表示され、投稿後に回ごとのいいね順へ切り替えられます。
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenPost(selectedLesson)}
              className="h-[47px] px-6 rounded-full bg-purple-500 text-white font-bold hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-200"
            >
              Post
            </button>
          </div>

          <div className="mt-8 space-y-8">
            {LESSON_SESSIONS.map((session) => {
              const sessionNotes = getSessionNotes(session)
              const isArchiveUnlocked = archivedSessions.includes(session.id)
              const canUnlockArchive = canSortByLikes && sessionNotes.some((note) => note.likes >= 100)

              return (
                <section key={session.id} className="border border-gray-200 rounded-md p-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h2 className="font-bold text-gray-900">{session.title}</h2>
                      <p className="text-xs text-gray-500">
                        {isArchiveUnlocked ? 'アーカイブ解放済み' : '条件達成後、この回のアーカイブを永続的に閲覧できます'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <FilterButton
                        active={sortBySession[session.id] !== 'likes'}
                        onClick={() => setSortBySession({ ...sortBySession, [session.id]: 'new' })}
                      >
                        新着順
                      </FilterButton>
                      <FilterButton
                        active={sortBySession[session.id] === 'likes'}
                        onClick={() => canSortByLikes && setSortBySession({ ...sortBySession, [session.id]: 'likes' })}
                        className={!canSortByLikes ? 'opacity-50 cursor-not-allowed' : ''}
                      >
                        いいね順
                      </FilterButton>
                      <button
                        type="button"
                        disabled={!canUnlockArchive && !isArchiveUnlocked}
                        onClick={() => onUnlockArchive(session.id)}
                        className={`h-7 px-3 rounded-full text-sm border transition-colors ${
                          isArchiveUnlocked
                            ? 'bg-gray-900 border-gray-900 text-white'
                            : canUnlockArchive
                              ? 'bg-white border-purple-500 text-purple-600 hover:bg-purple-50'
                              : 'bg-gray-50 border-gray-200 text-gray-400'
                        }`}
                      >
                        Archive
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sessionNotes.map((note) => (
                      <article key={note.id} className="rounded-md border border-gray-200 bg-white overflow-hidden">
                        <div className="aspect-square bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                          NOTE
                        </div>
                        <div className="p-3">
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-sm text-gray-900">@{note.author}</p>
                            <p className="text-xs text-gray-500">{note.date}</p>
                          </div>
                          <p className="mt-2 text-sm leading-6 text-gray-700">{note.text}</p>
                          <p className="mt-3 text-sm font-bold text-gray-900">♡ {note.likes}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        </section>
      )}
    </main>
  )
}

// =============================================================================
// 3. Post画面（投稿画面：スタブ・ポップアップダイアログ表示）
// =============================================================================
// 役割: ノートを新規投稿する画面
function Post({ lesson, onClose, onSubmit }) {
  const [title, setTitle] = useState('')
  const [selectedGrade, setSelectedGrade] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [selectedClasses, setSelectedClasses] = useState([])
  const [body, setBody] = useState('')
  const [fileName, setFileName] = useState('')

  const toggleClass = (item) => {
    if (selectedClasses.includes(item)) {
      setSelectedClasses(selectedClasses.filter((c) => c !== item))
    } else {
      setSelectedClasses([...selectedClasses, item])
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit({
      id: `mine-${Date.now()}`,
      sessionId: 1,
      author: 'me',
      text: body || title,
      likes: 0,
      date: 'たった今',
      title,
      grade: selectedGrade,
      course: selectedCourse,
      classes: selectedClasses,
      fileName,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-md bg-white p-6 shadow-lg">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-sm text-gray-500">{lesson?.title || '授業'} / 第1回に投稿</p>
            <h1 className="text-xl font-bold text-gray-900">ノートを投稿する</h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="投稿ダイアログを閉じる"
            className="w-9 h-9 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <label className="block">
            <span className="block font-bold text-sm mb-2 text-gray-900">タイトル</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="ノートのタイトル"
              className="w-full h-[47px] px-4 rounded-md border border-gray-200 bg-white text-base text-gray-900 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              required
            />
          </label>

          <section>
            <p className="font-bold text-sm mb-2 text-gray-900">学年</p>
            <div className="flex flex-wrap gap-2">
              {FIGMA_STRUCTURE.grades.map((grade) => (
                <FilterButton
                  key={grade}
                  active={selectedGrade === grade}
                  onClick={() => setSelectedGrade(grade)}
                >
                  {grade}
                </FilterButton>
              ))}
            </div>
          </section>

          <section>
            <p className="font-bold text-sm mb-2 text-gray-900">コース/領域</p>
            <div className="flex flex-wrap gap-2">
              {FIGMA_STRUCTURE.courses.map((course) => (
                <FilterButton
                  key={course}
                  active={selectedCourse === course}
                  onClick={() => setSelectedCourse(course)}
                >
                  {course}
                </FilterButton>
              ))}
            </div>
          </section>

          <ClassButtonGroup
            items={FIGMA_STRUCTURE.classes}
            selectedItems={selectedClasses}
            onToggle={toggleClass}
          />

          <label className="block">
            <span className="block font-bold text-sm mb-2 text-gray-900">ノート本文</span>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="共有したい内容や補足を書いてください"
              className="w-full min-h-[180px] p-4 rounded-md border border-gray-200 bg-white text-base text-gray-900 resize-y focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
            />
          </label>

          <label className="block">
            <span className="block font-bold text-sm mb-2 text-gray-900">ファイル</span>
            <div className="flex items-center gap-3">
              <input
                type="file"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                className="block w-full text-sm text-gray-600 file:mr-4 file:h-9 file:px-4 file:rounded-full file:border file:border-gray-300 file:bg-white file:text-sm file:text-gray-900 hover:file:bg-gray-50"
              />
              {fileName && <span className="shrink-0 text-sm text-gray-500">{fileName}</span>}
            </div>
          </label>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              className="h-[47px] px-8 rounded-full bg-purple-500 text-white font-bold hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-200"
            >
              投稿する
            </button>
            <button
              type="button"
              onClick={onClose}
              className="h-[47px] px-6 rounded-full border border-gray-300 bg-white text-gray-900 font-bold hover:bg-gray-50"
            >
              キャンセル
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// =============================================================================
// 4. App（画面切替 + Yearパネル状態の親）
// =============================================================================
// 役割:
//   - 現在表示中の画面（Home / Post）を保持する
//   - Yearパネルの開閉と選択年度を保持する（Yearは画面ではないので画面切替には絡まない）
function App() {
  // 現在の画面名（'Home' | 'Post'）— Yearは画面ではないので含めない
  const [currentPage, setCurrentPage] = useState('Home')
  const [isPostOpen, setIsPostOpen] = useState(false)
  const [postLesson, setPostLesson] = useState(FIGMA_STRUCTURE.notes[0])
  const [postedNotes, setPostedNotes] = useState([])
  const [canSortByLikes, setCanSortByLikes] = useState(false)
  const [archivedSessions, setArchivedSessions] = useState([])

  // Yearパネルの開閉状態（Sidebarの「Year」クリックでトグル）
  const [isYearOpen, setIsYearOpen] = useState(false)

  // 現在選択中の年度（デフォルトは最新の2026）
  // TODO: 年度切替は Home/Post の表示内容のフィルタに使う想定
  const [selectedYear, setSelectedYear] = useState(2026)

  const openPostDialog = (lesson = FIGMA_STRUCTURE.notes[0]) => {
    setPostLesson(lesson)
    setIsPostOpen(true)
  }

  const handleNavigate = (page) => {
    if (page === 'Post') {
      openPostDialog()
      return
    }
    setCurrentPage(page)
  }

  const handleSubmitPost = (note) => {
    setPostedNotes([note, ...postedNotes])
    setCanSortByLikes(true)
  }

  const unlockArchive = (sessionId) => {
    if (!archivedSessions.includes(sessionId)) {
      setArchivedSessions([...archivedSessions, sessionId])
    }
  }

  return (
    <div className="flex min-h-screen bg-white">
      {/* 共通：サイドバー（全画面に常駐 / Yearで右隣にパネル展開） */}
      <Sidebar
        currentPage={isPostOpen ? 'Post' : currentPage}
        onNavigate={handleNavigate}
        isYearOpen={isYearOpen}
        onToggleYear={() => setIsYearOpen((v) => !v)}
        selectedYear={selectedYear}
        onSelectYear={setSelectedYear}
      />

      {/* メイン領域：currentPageに応じて画面を差し替える（Yearは画面切替に関与しない） */}
      {currentPage === 'Home' && (
        <Home
          postedNotes={postedNotes}
          canSortByLikes={canSortByLikes}
          archivedSessions={archivedSessions}
          onOpenPost={openPostDialog}
          onUnlockArchive={unlockArchive}
        />
      )}
      {isPostOpen && (
        <Post
          lesson={postLesson}
          onClose={() => setIsPostOpen(false)}
          onSubmit={handleSubmitPost}
        />
      )}
    </div>
  )
}

export default App
