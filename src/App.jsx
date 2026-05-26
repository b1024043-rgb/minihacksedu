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
 */

import { useState } from 'react'
import { componentStructure } from './tokens'

const SearchIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" strokeLinecap="round" />
  </svg>
)

//Figmaで設計したUI構造をコード上で再現するための定数
const FIGMA_STRUCTURE = {
  sidebar: componentStructure.sidebar,
  grades: ['学部1年', '学部2年', '学部3年', '学部4年', '修士1年', '修士2年'],
  courses: ['情報システムコース', '情報デザインコース', '複雑系コース', '知能システムコース'],
  classes: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'],
  notes: [
    { id: 1, tag: 'ABCDクラス', title: 'オペレーションズリサーチ', year: '2026年度　前期' },
    { id: 2, tag: 'EFGクラス', title: 'オペレーションズリサーチ', year: '2026年度　前期' },
    { id: 3, tag: 'JKLクラス', title: 'オペレーションズリサーチ', year: '2026年度　前期' },
    { id: 4, tag: '', title: 'オペレーションズリサーチ', year: '2026年度　前期' },
    { id: 5, tag: '', title: 'オペレーションズリサーチ', year: '2026年度　前期' },
    { id: 6, tag: '', title: 'オペレーションズリサーチ', year: '2026年度　前期' },
  ],
}
// フィルターボタン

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
//クラス選択ボタン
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
//クラス選択ボタン（クラスは多いので小さめのサイズで表示）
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
//ノートカード
function NoteCard({ note }) {
  return (
    <div className="flex items-center gap-3 p-2 rounded-md bg-gray-50 hover:bg-gray-100 hover:shadow-md cursor-pointer transition-all">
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
    </div>
  )
}
//サイドバー
function Sidebar() {
  return (
    <aside
      className="border-r border-gray-200 py-6 px-2"
      style={{ width: componentStructure.sidebar.width }}
    >
      <div className="flex flex-col items-center gap-8">
        <div className="w-8 h-8 bg-purple-400 rounded-md" />
        {componentStructure.sidebar.items.map((item) => (
          <div key={item} className="flex flex-col items-center gap-1">
            <div className="w-6 h-6 border border-gray-400 rounded-sm" />
            <span className="text-xs text-gray-900">{item}</span>
          </div>
        ))}
      </div>
    </aside>
  )
}

//アプリの全体構造
function App() {
  const [selectedGrades, setSelectedGrades] = useState([])
  const [selectedCourses, setSelectedCourses] = useState([])
  const [selectedClasses, setSelectedClasses] = useState([])

  const toggleFilter = (state, setter, item) => {
    if (state.includes(item)) {
      setter(state.filter((s) => s !== item))
    } else {
      setter([...state, item])
    }
  }

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        {/* 検索バー */}
        <div className="relative mb-6 max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <SearchIcon className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="検索する"
            className="w-full h-[47px] pl-10 pr-4 rounded-full bg-gray-50 border border-gray-200 text-base text-gray-900 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
          />
        </div>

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
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
