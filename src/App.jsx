/**
 * App.jsx — Tailwind版
 *
 * 画面フロー:
 *   Home（授業カード一覧）
 *     ↓ カードクリック
 *   ClassNotes（タブ + マソンリーグリッド）
 *     ↓ ノートクリック
 *   NoteDetail（カルーセル + ♡|💬|🔖|⋯ + コメント展開）
 *     ↑ 「ノートを投稿」クリック
 *   PostModal（タグ複数選択 + タイトル + 画像）
 */

import { useState } from 'react'
import { componentStructure } from './tokens'

// ─── SVGアイコン ─────────────────────────────────────────────────

const HomeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10.5z" />
    <path d="M9 21V13h6v8" />
  </svg>
)

const CalendarIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
)

const SearchIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" strokeLinecap="round" />
  </svg>
)

const ChevronLeftIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...props}>
    <path d="M15 18l-6-6 6-6" />
  </svg>
)

const ChevronRightIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...props}>
    <path d="M9 18l6-6-6-6" />
  </svg>
)

const HeartIcon = ({ filled, ...props }) => (
  <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)

const CommentIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
)

const BookmarkIcon = ({ saved, ...props }) => (
  <svg viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </svg>
)

const FlagIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
    <line x1="4" y1="22" x2="4" y2="15" />
  </svg>
)

const ImageIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="M21 15l-5-5L5 21" />
  </svg>
)

// ─── アイコンマップ（サイドバー用） ─────────────────────────────
const SIDEBAR_ICONS = { Home: HomeIcon, Year: CalendarIcon }

// ─── 定数・データ ────────────────────────────────────────────────

const GRADES = ['学部1年', '学部2年', '学部3年', '学部4年', '修士1年', '修士2年']
const COURSES = ['情報システムコース', '情報デザインコース', '複雑系コース', '知能システムコース']
const CLASSES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']
const YEARS = Array.from({ length: 11 }, (_, i) => 2026 - i)
const NOTE_TAGS = ['講義', '過去問', '課題']

const SEMESTERS = ['前期', '後期']

const CLASS_LIST = [
  { id: 1, tag: 'ABCDクラス', title: 'オペレーションズリサーチ', semester: '前期', year: 2026 },
  { id: 2, tag: 'EFGクラス',  title: 'アルゴリズム論',           semester: '前期', year: 2026 },
  { id: 3, tag: 'JKLクラス',  title: 'データベース設計',          semester: '後期', year: 2026 },
  { id: 4, tag: 'ABCDクラス', title: '確率論',                   semester: '後期', year: 2026 },
  { id: 5, tag: 'EFGHクラス', title: 'コンピュータネットワーク',  semester: '前期', year: 2026 },
  { id: 6, tag: 'IJKLクラス', title: 'プログラミング言語論',      semester: '後期', year: 2026 },
  { id: 7, tag: 'ABCDクラス', title: '卒業研究',                  semester: '通年', year: 2026 },
  { id: 8, tag: 'EFGHクラス', title: '特別演習',                  semester: '通年', year: 2026 },
]

// TODO [api]: バックエンド実装後はこのハードコードを削除し GET /api/notes/:id/comments で取得する
//   - コメント投稿者のアバターURLもレスポンスに含める設計にすること
const SAMPLE_COMMENTS = [
  { id: 'c1', author: 'popopo', text: 'とてもわかりやすい！',               date: '3分前' },
  { id: 'c2', author: 'hana',   text: 'この部分が特に助かりました',         date: '15分前' },
  { id: 'c3', author: 'masa',   text: 'ありがとうございます！参考になります', date: '1時間前' },
]

// TODO [api]: バックエンド実装後はこのハードコードを削除し GET /api/classes/:id/notes で取得する
//   - 認証ユーザー以外のノートも含めて返すことで他ユーザーのノートが閲覧できるようになる
//   - 各ノートに author_avatar_url フィールドを追加してアイコン表示に使う
const SAMPLE_NOTES = [
  { id: 'n1',  classId: 1, author: 'Mike',  tags: ['課題'],  title: '第1回ノート',   likes: 12, commentCount: 3, date: '5分前',   h: 'h-52', bg: 'bg-gray-300' },
  { id: 'n2',  classId: 1, author: 'mika',  tags: ['講義'],  title: '講義まとめ',   likes: 8,  commentCount: 1, date: '18分前',  h: 'h-36', bg: 'bg-slate-200' },
  { id: 'n3',  classId: 1, author: 'ren',   tags: ['過去問'], title: '過去問集',     likes: 24, commentCount: 5, date: '1時間前', h: 'h-64', bg: 'bg-stone-200' },
  { id: 'n4',  classId: 1, author: 'sora',  tags: ['課題'],  title: '課題レポート', likes: 6,  commentCount: 0, date: '2時間前', h: 'h-44', bg: 'bg-zinc-200' },
  { id: 'n5',  classId: 1, author: 'yui',   tags: ['講義'],  title: '講義ノート',   likes: 31, commentCount: 7, date: '昨日',    h: 'h-72', bg: 'bg-gray-200' },
  { id: 'n6',  classId: 1, author: 'kai',   tags: ['課題'],  title: 'まとめ資料',   likes: 15, commentCount: 2, date: '昨日',    h: 'h-48', bg: 'bg-slate-300' },
  { id: 'n7',  classId: 1, author: 'aya',   tags: ['過去問'], title: '解答例',       likes: 42, commentCount: 9, date: '2日前',   h: 'h-40', bg: 'bg-stone-300' },
  { id: 'n8',  classId: 1, author: 'leo',   tags: ['講義'],  title: '板書メモ',     likes: 19, commentCount: 4, date: '3日前',   h: 'h-60', bg: 'bg-gray-300' },
  { id: 'n9',  classId: 1, author: 'hana',  tags: ['課題'],  title: 'レポート',     likes: 9,  commentCount: 1, date: '3日前',   h: 'h-56', bg: 'bg-zinc-300' },
  { id: 'n10', classId: 1, author: 'masa',  tags: ['講義'],  title: 'スライドメモ', likes: 27, commentCount: 6, date: '4日前',   h: 'h-44', bg: 'bg-slate-200' },
]

// ─── 共通部品 ────────────────────────────────────────────────────

function SearchBar({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
        <SearchIcon className="w-4 h-4" />
      </span>
      <input
        type="text"
        placeholder="検索する"
        className="w-full h-12 pl-11 pr-4 rounded-full bg-gray-100 border-0 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-200"
      />
    </div>
  )
}

function FilterButton({ active, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-7 px-3 rounded-full text-sm border transition-colors ${
        active
          ? 'bg-purple-500 border-purple-500 text-white'
          : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
      } ${className}`}
    >
      {children}
    </button>
  )
}

function FilterButtonGroup({ label, items, selectedItems, onToggle }) {
  return (
    <div className="mb-5">
      <p className="text-sm font-bold text-gray-900 mb-2">{label}</p>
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

function ClassButtonGroup({ items, selectedItems, onToggle }) {
  return (
    <div>
      <p className="text-sm font-bold text-gray-900 mb-2">クラス</p>
      <div className="flex flex-wrap gap-2">
        {items.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onToggle(c)}
            className={`w-[42px] h-6 rounded-full border text-sm transition-colors ${
              selectedItems.includes(c)
                ? 'bg-purple-500 border-purple-500 text-white'
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}

function ClassCard({ cls, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 hover:shadow-sm transition-all text-left w-full"
    >
      <div className="w-[88px] h-[60px] rounded-md bg-gray-300 shrink-0" />
      <div className="flex-1 min-w-0">
        {cls.tag && <p className="text-xs text-gray-500 mb-0.5">{cls.tag}</p>}
        <p className="font-bold text-sm text-gray-900 truncate">{cls.title}</p>
        <p className="text-xs text-gray-400 text-right mt-1">{cls.year}年度 {cls.semester}</p>
      </div>
    </button>
  )
}

function NoteGridCard({ note, bookmarked, onBookmark, onClick }) {
  return (
    <div className="break-inside-avoid mb-3 w-full">
      <button
        type="button"
        onClick={onClick}
        className={`w-full ${note.h} ${note.bg} rounded-xl block`}
      />
      {/* TODO [icon]: 投稿者アバターと名前をカード下に表示する */}
      {/*   - note.author_avatar_url が取得できたら <img> で表示、未取得はイニシャル円で代替 */}
      <div className="flex items-center mt-1.5 px-0.5">
        <span className="text-xs text-gray-400 flex items-center gap-0.5">
          <HeartIcon className="w-3 h-3" />
          {note.likes}
        </span>
        <div className="flex-1" />
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onBookmark(note.id) }}
          className={`transition-colors ${bookmarked ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <BookmarkIcon saved={bookmarked} className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}

// ─── サイドバー ──────────────────────────────────────────────────

function Sidebar({ currentPage, onNavigate, isYearOpen, onToggleYear, selectedYear, onSelectYear, selectedSemesters, onToggleSemester }) {
  return (
    <div className="flex h-screen shrink-0">
      <aside
        className="border-r border-gray-200 py-6 flex flex-col items-center gap-6 h-screen"
        style={{ width: componentStructure.sidebar.width }}
      >
        {/* TODO [icon]: ログインユーザーのアバター画像をここに表示する */}
        {/*   - 認証後に取得したプロフィール画像URLを <img> で差し替える */}
        <div className="w-8 h-8 bg-green-500 rounded-lg" />
        {componentStructure.sidebar.items.map((item) => {
          const Icon = SIDEBAR_ICONS[item]
          const isYear = item === 'Year'
          const active = isYear ? isYearOpen : currentPage === item
          return (
            <button
              key={item}
              type="button"
              onClick={() => (isYear ? onToggleYear() : onNavigate(item))}
              className="flex flex-col items-center gap-1 focus:outline-none"
            >
              <Icon
                className={`w-6 h-6 transition-colors ${
                  active ? 'text-purple-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              />
              <span className={`text-[10px] ${active ? 'text-purple-600 font-bold' : 'text-gray-400'}`}>
                {item}
              </span>
            </button>
          )
        })}
      </aside>

      {isYearOpen && (
        <aside
          className="border-r border-gray-200 bg-white shrink-0 flex flex-col h-screen"
          style={{ width: '200px' }}
        >
          <div className="flex items-center justify-between px-4 pt-5 pb-2">
            <h2 className="text-lg font-normal text-gray-900">年度別</h2>
            <button
              type="button"
              onClick={onToggleYear}
              aria-label="年度パネルを閉じる"
              className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-700 text-base"
            >
              ✕
            </button>
          </div>
          <div className="flex flex-col items-center gap-3 px-4 pt-4 overflow-y-auto flex-1">
            {YEARS.map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => onSelectYear(y)}
                className={`w-full h-7 rounded-full border text-sm transition-colors ${
                  selectedYear === y
                    ? 'bg-purple-500 border-purple-500 text-white'
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {y}
              </button>
            ))}
          </div>

          <div className="px-4 py-4 border-t border-gray-100 shrink-0">
            <p className="text-xs text-gray-400 mb-2">学期</p>
            <div className="flex gap-2">
              {SEMESTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onToggleSemester(s)}
                  className={`flex-1 h-7 rounded-full border text-sm transition-colors ${
                    selectedSemesters.includes(s)
                      ? 'bg-purple-500 border-purple-500 text-white'
                      : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </aside>
      )}
    </div>
  )
}

// ─── 授業ヘッダー（ClassNotes / NoteDetail 共通） ────────────────

function ClassHeader({ cls, onBack }) {
  return (
    <div className="border-b border-gray-100 px-4 py-3 flex flex-wrap items-center gap-x-3 gap-y-1 shrink-0">
      {onBack && (
        <button type="button" onClick={onBack} className="text-gray-500 hover:text-gray-700 mr-1">
          <ChevronLeftIcon className="w-4 h-4" />
        </button>
      )}
      <span className="font-bold text-sm text-gray-900">{cls.title}</span>
      <span className="text-sm text-gray-400">{cls.year}年度</span>
      <span className="text-sm text-gray-400">{cls.semester}</span>
      <span className="text-xs text-gray-300 mx-1">|</span>
      {NOTE_TAGS.map((tag) => (
        <button
          key={tag}
          className="text-xs flex items-center gap-0.5 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ChevronRightIcon className="w-3 h-3" />
          {tag}
        </button>
      ))}
    </div>
  )
}

// ─── 1. Home 画面 ─────────────────────────────────────────────────

function Home({ onSelectClass, selectedYear, selectedSemesters }) {
  const [selectedGrades, setSelectedGrades] = useState([])
  const [selectedCourses, setSelectedCourses] = useState([])
  const [selectedClasses, setSelectedClasses] = useState([])

  const toggle = (state, setter, item) =>
    setter(state.includes(item) ? state.filter((s) => s !== item) : [...state, item])

  const filteredClasses = CLASS_LIST.filter((cls) => {
    if (cls.year !== selectedYear) return false
    if (selectedSemesters.length === 0) return true
    if (cls.semester === '通年') return true
    return selectedSemesters.includes(cls.semester)
  })

  return (
    <main className="flex-1 flex flex-col overflow-hidden">
      <div className="shrink-0 px-8 pt-6 pb-2">
        <SearchBar className="mb-6" />
        <FilterButtonGroup
          label="学年"
          items={GRADES}
          selectedItems={selectedGrades}
          onToggle={(item) => toggle(selectedGrades, setSelectedGrades, item)}
        />
        <FilterButtonGroup
          label="コース/領域"
          items={COURSES}
          selectedItems={selectedCourses}
          onToggle={(item) => toggle(selectedCourses, setSelectedCourses, item)}
        />
        <ClassButtonGroup
          items={CLASSES}
          selectedItems={selectedClasses}
          onToggle={(item) => toggle(selectedClasses, setSelectedClasses, item)}
        />
      </div>
      <div className="flex-1 overflow-y-auto px-8 pb-6">
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {filteredClasses.map((cls) => (
            <ClassCard key={cls.id} cls={cls} onClick={() => onSelectClass(cls)} />
          ))}
        </div>
      </div>
    </main>
  )
}

// ─── 2. ClassNotes 画面（タブ + マソンリーグリッド） ──────────────

function ClassNotes({ cls, postedNotes, bookmarkedNoteIds, onToggleBookmark, onPost, onNoteClick, onBack }) {
  const [tab, setTab] = useState('new')

  const myNotes = postedNotes.filter((n) => n.classId === cls.id)
  const hasPosted = myNotes.length > 0

  // TODO [api]: SAMPLE_NOTES を GET /api/classes/:id/notes のレスポンスに差し替える
  //   - 自分のノート（myNotes）と他ユーザーのノートをサーバー側で統合して返す設計にすると
  //     フロントでの結合処理（この配列リテラル）が不要になる
  const allNotes = [
    ...myNotes.map((n) => ({ ...n, h: 'h-52', bg: 'bg-purple-100' })),
    ...SAMPLE_NOTES.filter((n) => n.classId === cls.id),
  ]

  const displayed =
    tab === 'likes'
      ? [...allNotes].sort((a, b) => b.likes - a.likes)
      : tab === 'bookmarks'
        ? allNotes.filter((n) => bookmarkedNoteIds.has(n.id))
        : allNotes

  const TABS = [
    { key: 'new',       label: '新着順' },
    { key: 'likes',     label: 'いいね順' },
    { key: 'bookmarks', label: 'ブックマーク' },
  ]

  return (
    <main className="flex-1 flex flex-col overflow-hidden">
      <ClassHeader cls={cls} onBack={onBack} />

      <div className="flex items-center px-4 border-b border-gray-100 shrink-0">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              tab === key
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-400 hover:text-gray-700'
            }`}
          >
            {label}
          </button>
        ))}
        <div className="flex-1" />
        <button
          type="button"
          onClick={onPost}
          className="h-8 px-5 rounded-full bg-purple-500 text-white text-xs font-bold hover:bg-purple-600 focus:outline-none"
        >
          ノートを投稿
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {tab === 'likes' && !hasPosted ? (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400">
            <p className="font-bold text-gray-700">ノートを投稿するといいね順で閲覧できます</p>
            <p className="text-sm mt-2">この授業にノートを投稿すると有効になります</p>
            <button
              type="button"
              onClick={onPost}
              className="mt-6 h-9 px-6 rounded-full bg-purple-500 text-white text-sm font-bold hover:bg-purple-600"
            >
              ノートを投稿する
            </button>
          </div>
        ) : tab === 'bookmarks' && displayed.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400">
            <p className="font-bold text-gray-700">ブックマークはまだありません</p>
            <p className="text-sm mt-2">ノートを開いて栞マークを押すと保存されます</p>
          </div>
        ) : displayed.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400">
            <p className="font-bold">まだノートがありません</p>
            <button
              type="button"
              onClick={onPost}
              className="mt-4 h-9 px-6 rounded-full bg-purple-500 text-white text-sm font-bold hover:bg-purple-600"
            >
              最初に投稿する
            </button>
          </div>
        ) : (
          <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-3">
            {displayed.map((note) => (
              <NoteGridCard
                key={note.id}
                note={note}
                bookmarked={bookmarkedNoteIds.has(note.id)}
                onBookmark={onToggleBookmark}
                onClick={() => onNoteClick(note)}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

// ─── 3. NoteDetail 画面 ──────────────────────────────────────────

function NoteDetail({ note, cls, isSaved, onToggleSave, onBack }) {
  const [liked, setLiked] = useState(false)
  const [commentsOpen, setCommentsOpen] = useState(false)

  const related = SAMPLE_NOTES.filter((n) => n.id !== note.id).slice(0, 5)

  return (
    <main className="flex-1 flex flex-col overflow-hidden">
      <ClassHeader cls={cls} onBack={onBack} />

      <div className="flex-1 overflow-y-auto">
        <div className="flex items-center px-4 py-4">
          {/* TODO [icon]: 投稿者のアバター画像をAPIから取得して表示する */}
          {/*   - note.author_avatar_url を <img src={note.author_avatar_url}> に差し替える */}
          <div className="w-9 h-9 rounded-full bg-gray-300 mr-3 shrink-0" />
          <span className="font-bold text-gray-900">{note.author}</span>
        </div>

        <div className="overflow-x-auto flex gap-3 px-4 pb-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`shrink-0 rounded-xl ${note.bg} w-[320px] h-[420px]`} />
          ))}
        </div>

        {/* アクション行: ♡ | 💬toggle | flex-1 | 🔖 | ⋯ */}
        <div className="flex items-center gap-4 px-4 py-3 border-t border-gray-100">
          <button
            type="button"
            onClick={() => setLiked((v) => !v)}
            className={`flex items-center gap-1.5 transition-colors ${
              liked ? 'text-red-500' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <HeartIcon filled={liked} className="w-5 h-5" />
            <span className="text-sm">{note.likes + (liked ? 1 : 0)}</span>
          </button>

          <button
            type="button"
            onClick={() => setCommentsOpen((v) => !v)}
            className={`transition-colors ${
              commentsOpen ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <CommentIcon className="w-5 h-5" />
          </button>

          <div className="flex-1" />

          <button
            type="button"
            onClick={onToggleSave}
            className={`transition-colors ${isSaved ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <BookmarkIcon saved={isSaved} className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => alert('このノートを報告しました')}
            className="text-gray-400 hover:text-red-400 transition-colors"
            title="報告する"
          >
            <FlagIcon className="w-5 h-5" />
          </button>
        </div>

        {/* コメント（💬で展開/折りたたみ） */}
        {commentsOpen && (
          <div className="border-t border-gray-100 px-4 py-3">
            <p className="text-sm font-bold text-gray-900 mb-3">コメント：{note.commentCount}件</p>
            {note.commentCount > 0 ? (
              <div className="divide-y divide-gray-100">
                {SAMPLE_COMMENTS.slice(0, note.commentCount).map((c) => (
                  <div key={c.id} className="flex gap-3 py-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-gray-900">{c.author}</p>
                      <p className="text-sm text-gray-600 mt-0.5">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">まだコメントはありません</p>
            )}
          </div>
        )}

        <div className="border-t border-gray-100 p-4">
          <div className="grid grid-cols-5 gap-2">
            {related.map((n) => (
              <div key={n.id} className={`aspect-square rounded-md ${n.bg}`} />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

// ─── 4. PostModal（タグ複数選択 + タイトル + 画像） ──────────────

function PostModal({ cls, onClose, onSubmit }) {
  const [selectedTags, setSelectedTags] = useState([])
  const [title, setTitle] = useState('')

  const toggleTag = (tag) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )

  // TODO [api]: バックエンド実装後は onSubmit 呼び出しの前に POST /api/notes でサーバーへ送信する
  //   - 成功レスポンスの note オブジェクト（IDなどサーバー採番の値）を onSubmit に渡す
  //   - 画像アップロードは multipart/form-data で別途 POST /api/uploads に送る
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({
      id: `mine-${Date.now()}`,
      classId: cls.id,
      author: 'me',
      tags: selectedTags.length > 0 ? selectedTags : ['講義'],
      title,
      text: title,
      likes: 0,
      commentCount: 0,
      date: 'たった今',
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl overflow-hidden">
        <div className="px-5 pt-5 pb-4 border-b border-gray-100 flex items-center gap-4">
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 shrink-0"
            aria-label="閉じる"
          >
            ✕
          </button>
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-lg bg-gray-300 shrink-0" />
            <div>
              <p className="font-bold text-sm text-gray-900">{cls.title}</p>
              <p className="text-xs text-gray-400 mt-0.5">{cls.year}年度 {cls.semester}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-5 py-4">
          <p className="text-sm font-bold text-gray-700 mb-2">ノートのタグ（複数選択可）</p>
          <div className="flex gap-3 mb-5">
            {NOTE_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`flex items-center gap-1 text-sm px-3 py-1 rounded-full border transition-colors ${
                  selectedTags.includes(tag)
                    ? 'bg-purple-500 border-purple-500 text-white'
                    : 'border-gray-200 text-gray-600 hover:border-purple-400'
                }`}
              >
                <ChevronRightIcon className="w-3 h-3" />
                {tag}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="ノートタイトル"
            className="w-full text-2xl font-medium text-gray-800 placeholder-gray-300 border-none outline-none bg-transparent mb-6 py-1"
            required
          />

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <button type="button" className="text-gray-400 hover:text-gray-600">
              <ImageIcon className="w-6 h-6" />
            </button>
            <button
              type="submit"
              className="h-10 px-7 rounded-full bg-green-500 text-white font-bold text-sm hover:bg-green-600 focus:outline-none"
            >
              投稿する
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── App（ルーティング） ──────────────────────────────────────────

function App() {
  const [view, setView] = useState('home')
  const [selectedClass, setSelectedClass] = useState(null)
  const [selectedNote, setSelectedNote] = useState(null)
  const [postedNotes, setPostedNotes] = useState([])
  const [bookmarkedNoteIds, setBookmarkedNoteIds] = useState(new Set())
  const [isPostOpen, setIsPostOpen] = useState(false)
  const [isYearOpen, setIsYearOpen] = useState(false)
  const [selectedYear, setSelectedYear] = useState(2026)
  const [selectedSemesters, setSelectedSemesters] = useState([])

  const toggleSemester = (s) =>
    setSelectedSemesters((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    )

  const toggleBookmark = (noteId) =>
    setBookmarkedNoteIds((prev) => {
      const next = new Set(prev)
      if (next.has(noteId)) next.delete(noteId)
      else next.add(noteId)
      return next
    })

  const handleNavigate = (page) => {
    if (page === 'Home') {
      setView('home')
      setSelectedClass(null)
      setSelectedNote(null)
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <Sidebar
        currentPage={view === 'home' ? 'Home' : 'other'}
        onNavigate={handleNavigate}
        isYearOpen={isYearOpen}
        onToggleYear={() => setIsYearOpen((v) => !v)}
        selectedYear={selectedYear}
        onSelectYear={setSelectedYear}
        selectedSemesters={selectedSemesters}
        onToggleSemester={toggleSemester}
      />

      {view === 'home' && (
        <Home
          onSelectClass={(cls) => {
            setSelectedClass(cls)
            setView('classNotes')
          }}
          selectedYear={selectedYear}
          selectedSemesters={selectedSemesters}
        />
      )}

      {view === 'classNotes' && selectedClass && (
        <ClassNotes
          cls={selectedClass}
          postedNotes={postedNotes}
          bookmarkedNoteIds={bookmarkedNoteIds}
          onToggleBookmark={toggleBookmark}
          onPost={() => setIsPostOpen(true)}
          onNoteClick={(note) => {
            setSelectedNote(note)
            setView('noteDetail')
          }}
          onBack={() => {
            setView('home')
            setSelectedClass(null)
          }}
        />
      )}

      {view === 'noteDetail' && selectedClass && selectedNote && (
        <NoteDetail
          note={selectedNote}
          cls={selectedClass}
          isSaved={bookmarkedNoteIds.has(selectedNote.id)}
          onToggleSave={() => toggleBookmark(selectedNote.id)}
          onBack={() => setView('classNotes')}
        />
      )}

      {isPostOpen && selectedClass && (
        <PostModal
          cls={selectedClass}
          onClose={() => setIsPostOpen(false)}
          onSubmit={(note) => {
            setPostedNotes((prev) => [note, ...prev])
            setIsPostOpen(false)
          }}
        />
      )}
    </div>
  )
}

export default App
