/**
 * App.jsx — Figmaデザイン準拠レイアウト
 *
 * 画面フロー:
 *   Home（授業カード一覧）
 *     ↓ カードクリック
 *   ClassSessions（授業実施日一覧）
 *     ↓ 回クリック
 *   ClassNotes（タブ + マソンリーグリッド）
 *     ↓ ノートクリック
 *   NoteDetail（画像カルーセル + いいね + コメント）
 *     ↓ 「ノートを投稿」クリック
 *   PostModal（タグ + タイトル + 画像アップロード）
 */

import { useState } from 'react'
import { componentStructure } from './tokens'

// ─── SVG アイコン ─────────────────────────────────────────────────

const HomeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10.5z" />
    <path d="M9 21V13h6v8" />
  </svg>
)

const PostIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M12 8v8M8 12h8" />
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

const ChevronDownIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...props}>
    <path d="M6 9l6 6 6-6" />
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

const DotsIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <circle cx="5" cy="12" r="1.5" />
    <circle cx="12" cy="12" r="1.5" />
    <circle cx="19" cy="12" r="1.5" />
  </svg>
)

const ImageIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="M21 15l-5-5L5 21" />
  </svg>
)

const BookmarkIcon = ({ saved, ...props }) => (
  <svg viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </svg>
)

// ─── アイコンマップ（サイドバー用） ─────────────────────────────
// TODO [M5-T2] サイドバーに「設定」ページを追加しよう（チャレンジ課題）
// 【要件】
//   1. 歯車アイコン（SettingsIcon）を SVG で自分で書く
//      参考: 他のアイコン（HomeIcon など）の書き方を真似する
//   2. SIDEBAR_ICONS に Settings: SettingsIcon を追加する
//   3. componentStructure.sidebar.items に 'Settings' を追加する（tokens.js）
//   4. App の view state に 'settings' を追加し、Settings 画面コンポーネントを作る
//   5. Settings 画面には「表示年度のデフォルト」を変えるセレクトボックスを置く
// ヒント: 既存の handleNavigate と view の切り替えロジックを参考にする
// ※ この課題は正解が1つではない。自分なりのアプローチで実装してみよう
const SIDEBAR_ICONS = { Home: HomeIcon, Post: PostIcon, Year: CalendarIcon }

// ─── 定数・データ ────────────────────────────────────────────────

const GRADES = ['学部1年', '学部2年', '学部3年', '学部4年', '修士1年', '修士2年']
const COURSES = ['情報システムコース', '情報デザインコース', '複雑系コース', '知能システムコース']
const CLASSES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']
const YEARS = Array.from({ length: 11 }, (_, i) => 2026 - i)
// TODO [M2-T2] NOTE_TAGS に新しいタグ '実験' を末尾に追加しよう
// 追加後にPostModalを開くと「実験」ボタンが増えているはず
// コードを何も変えなくても自動で反映される仕組みを確認しよう
//   → PostModal の中で NOTE_TAGS を .map() しているのを探してみよう
const NOTE_TAGS = ['課題', '講義', '過去問','実験']

// TODO [M1-T2] CLASS_LIST に自分の好きな授業を1件追加しよう
// - 既存の行をコピーして末尾に貼り付け、中身を書き換えるだけでOK
// - id は既存と被らない数値にすること（例: id: 7）
// - semester は '前期' か '後期' どちらかにすること
// 完成条件: Home 画面のカードグリッドに追加した授業が表示されている
const CLASS_LIST = [
  { id: 1, tag: 'ABCDクラス', title: 'オペレーションズリサーチ', semester: '前期', year: 2026 },
  { id: 2, tag: 'EFGクラス', title: 'アルゴリズム論', semester: '前期', year: 2026 },
  { id: 3, tag: 'JKLクラス', title: 'データベース設計', semester: '後期', year: 2026 },
  { id: 4, tag: 'ABCDクラス', title: '確率論', semester: '後期', year: 2026 },
  { id: 5, tag: 'EFGHクラス', title: 'コンピュータネットワーク', semester: '前期', year: 2026 },
  { id: 6, tag: 'IJKLクラス', title: 'プログラミング言語論', semester: '後期', year: 2026 },
  { id: 7, tag: 'ABCDEFGHIJKLクラス', title: 'キャリアガイダンス', semester: '前期', year: 2026 },
  { id: 8, tag: 'ABCDクラス', title: '卒業研究',  semester: '通年', year: 2026 },
  { id: 9, tag: 'EFGHクラス', title: '特別演習',   semester: '通年', year: 2026 },
  // ↑ この行の下に追加する
]

// TODO [M2-T1] 授業のセッションを 8 回分に増やそう
// 現在は第1〜5回しかない。第6〜8回を自分で追加すること
// - date は '2026-MM-DD' 形式。1週間 = 7日ずつ進める
// - title は '第X回 〇〇' の形式なら内容は自由
// 確認方法: Home でどれかの授業カードをクリック → 一覧に8行表示されていること
const SESSIONS_TEMPLATE = [
  { id: 1, title: '第1回 ガイダンス', date: '2026-04-10' },
  { id: 2, title: '第2回 基礎概念', date: '2026-04-17' },
  { id: 3, title: '第3回 演習', date: '2026-04-24' },
  { id: 4, title: '第4回 応用', date: '2026-05-01' },
  { id: 5, title: '第5回 中間まとめ', date: '2026-05-08' },
  // ↑ 第6〜8回をここに追加する
]

// TODO [M2-T3] SAMPLE_NOTES に自分のノートを2件追加しよう
// - h: カードの高さクラス。h-36 / h-44 / h-52 / h-64 / h-72 から選ぶ
// - bg: 背景色クラス。bg-gray-200 / bg-purple-100 / bg-blue-100 など
// - id は 'n11', 'n12' など既存と被らない文字列にする
// 確認: ClassNotes画面のグリッドに追加したカードが表示されていること
// マソンリーグリッド用サンプルノート（高さバリエーション）
const SAMPLE_NOTES = [
  { id: 'n1',  author: 'Mike',  tags: '課題',  title: '第1回ノート',   likes: 12, commentCount: 3, date: '5分前',   h: 'h-52', bg: 'bg-gray-300' },
  { id: 'n2',  author: 'mika',  tags: '講義',  title: '講義まとめ',   likes: 8,  commentCount: 1, date: '18分前',  h: 'h-36', bg: 'bg-slate-200' },
  { id: 'n3',  author: 'ren',   tags: '過去問', title: '過去問集',     likes: 24, commentCount: 5, date: '1時間前', h: 'h-64', bg: 'bg-stone-200' },
  { id: 'n4',  author: 'sora',  tags: '課題',  title: '課題レポート', likes: 6,  commentCount: 0, date: '2時間前', h: 'h-44', bg: 'bg-zinc-200' },
  { id: 'n5',  author: 'yui',   tags: '講義',  title: '講義ノート',   likes: 31, commentCount: 7, date: '昨日',    h: 'h-72', bg: 'bg-gray-200' },
  { id: 'n6',  author: 'kai',   tags: '課題',  title: 'まとめ資料',   likes: 15, commentCount: 2, date: '昨日',    h: 'h-48', bg: 'bg-slate-300' },
  { id: 'n7',  author: 'aya',   tags: '過去問', title: '解答例',       likes: 42, commentCount: 9, date: '2日前',   h: 'h-40', bg: 'bg-stone-300' },
  { id: 'n8',  author: 'leo',   tags: '講義',  title: '板書メモ',     likes: 19, commentCount: 4, date: '3日前',   h: 'h-60', bg: 'bg-gray-300' },
  { id: 'n9',  author: 'hana',  tags: '課題',  title: 'レポート',     likes: 9,  commentCount: 1, date: '3日前',   h: 'h-56', bg: 'bg-zinc-300' },
  { id: 'n10', author: 'masa',  tags: '講義',  title: 'スライドメモ', likes: 27, commentCount: 6, date: '4日前',   h: 'h-44', bg: 'bg-slate-200' },
  { id: 'n11', author: 'eito',  tags: '課題',  title: 'ノートタイトル1',linkes:0,commentCount: 0,  date: 'たった今' ,h: 'h-52', bg: 'bg-purple-100',},
  { id: 'n12', author: 'eito',  tags: '課題',  title: 'ノートタイトル2',linkes:0,commentCount: 0,  date: 'たった今' ,h: 'h-72', bg: 'bg-gray-100',}
]

const SAMPLE_COMMENTS = [
  { id: 'c1', author: 'popopo', text: 'とてもわかりやすい！',           date: '3分前' },
  { id: 'c2', author: 'hana',   text: 'この部分が特に助かりました',     date: '15分前' },
  { id: 'c3', author: 'masa',   text: 'ありがとうございます！参考になります', date: '1時間前' },
]

// ─── 共通部品 ────────────────────────────────────────────────────

// TODO [M3-T2] SearchBar を「制御コンポーネント」に変えよう
// 【ステップA】SearchBar の引数に value と onChange を追加する
//   変更前: function SearchBar({ placeholder, className })
//   変更後: function SearchBar({ placeholder, className, value, onChange })
//   そして <input> に value={value} onChange={onChange} を追加する
//
// 【ステップB】Home から SearchBar を呼ぶ際に useState を渡す
//   Home の先頭で: const [searchText, setSearchText] = useState('')
//   呼び出し部分: <SearchBar value={searchText} onChange={(e) => setSearchText(e.target.value)} />
//
// ※ この段階では絞り込みはしなくてよい（M4-T2 で実装する）
// 確認: 入力内容が入力欄に表示されればOK
function SearchBar({ placeholder = '授業名・キーワードで検索', className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
        <SearchIcon className="w-4 h-4" />
      </span>
      <input
        type="text"
        placeholder={placeholder}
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

// 授業カード（Home の 4 カラムグリッド）
function ClassCard({ cls, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 hover:shadow-sm transition-all text-left w-full"
    >
      <div className="w-[88px] h-[60px] rounded-md bg-gray-300 shrink-0" />
      <div className="flex-1 min-w-0">
        {/* TODO [M1-T3] タグ文字列をバッジ（カプセル型）スタイルに変えよう
            現在は <p className="text-xs text-gray-500 ..."> でプレーンなテキストになっている
            ヒント: className に以下を追加すると丸いバッジになる
              bg-purple-100  rounded-full  px-2  py-0.5  text-purple-700
            完成条件: 「ABCDクラス」などのタグがカプセル型のバッジとして表示されている */}
        {cls.tag && <p className="text-xs text-gray-500 mb-0.5 bg-purple-100 rounded-full px-2 py-0.5 text-purple-700 ">{cls.tag}</p>}
        <p className="font-bold text-sm text-gray-900 truncate">{cls.title}</p>
        {/* TODO [M3-T1] cls.semester の値に応じて学期バッジを追加しよう
            cls.semester には '前期' か '後期' が入っている
            前期 → bg-blue-100 text-blue-700 のバッジ
            後期 → bg-orange-100 text-orange-700 のバッジ
            ヒント: {cls.semester === '前期' ? (前期用JSX) : (後期用JSX)} のように三項演算子を使う
            完成条件: カードに前期/後期のバッジが色違いで表示されている */}
            <span className={`text-xs rounded-full px-2 py-0.5 ${
              cls.semester === '前期'
              ? 'bg-blue-100 text-blue-700'
              : 'bg-orange-100 text-orange-700'
              }`}>
                {cls.semester}
              </span>

            
        <p className="text-xs text-gray-400 text-right mt-1">{cls.year}年度　{cls.semester}</p>
      </div>
    </button>
  )
}

// ─── サイドバー ──────────────────────────────────────────────────

function Sidebar({ currentPage, onNavigate, isYearOpen, onToggleYear, selectedYear, onSelectYear }) {
  return (
    <div className="flex shrink-0">
      <aside
        className="border-r border-gray-200 py-6 flex flex-col items-center gap-6"
        style={{ width: componentStructure.sidebar.width }}
      >
        {/* ロゴ */}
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

      {/* 年度パネル */}
      {isYearOpen && (
        <aside
          className="border-r border-gray-200 bg-white shrink-0 flex flex-col"
          style={{ width: '200px', minHeight: '100vh' }}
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
          <div className="flex flex-col items-center gap-3 px-4 pt-4 pb-6 overflow-y-auto">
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
        </aside>
      )}
    </div>
  )
}

// ─── 授業ヘッダー（ClassNotes / NoteDetail 共通） ────────────────

function ClassHeader({ cls, activeTag = null, onBack }) {
  return (
    <div className="border-b border-gray-100 px-4 py-3 flex flex-wrap items-center gap-x-3 gap-y-1">
      {onBack && (
        <button type="button" onClick={onBack} className="text-gray-500 hover:text-gray-700 mr-1">
          <ChevronLeftIcon className="w-4 h-4" />
        </button>
      )}
      <span className="font-bold text-sm text-gray-900">{cls.title}</span>
      <span className="text-sm text-gray-400">{cls.year}年度</span>
      <span className="text-sm text-gray-400">{cls.semester}</span>
      <span className="text-xs text-gray-300 mx-1">|</span>
      {['過去問'].map((tag) => (
        <button
          key={tag}
          className={`text-xs flex items-center gap-0.5 transition-colors ${
            activeTag === tag ? 'text-purple-600 font-bold' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <ChevronRightIcon className="w-3 h-3" />
          {tag}
        </button>
      ))}
    </div>
  )
}

// ─── 1. Home 画面 ─────────────────────────────────────────────────

function Home({ onSelectClass }) {
  const [selectedGrades, setSelectedGrades] = useState([])
  const [selectedCourses, setSelectedCourses] = useState([])
  const [selectedClasses, setSelectedClasses] = useState([])

  const toggle = (state, setter, item) =>
    setter(state.includes(item) ? state.filter((s) => s !== item) : [...state, item])

  return (
    <main className="flex-1 overflow-y-auto px-8 py-6">
      {/* TODO [M4-T2] 検索バーの入力で CLASS_LIST を絞り込もう（M3-T2 の続き）
          M3-T2 で searchText を useState で管理できるようになった
          ここでは filtered の条件に以下を追加する:
            cls.title.includes(searchText)
          ヒント: String.prototype.includes() → 文字列が含まれていれば true を返す
          発展課題: 大文字小文字を無視するには .toLowerCase() を両方につける
          完成条件: 検索バーに入力すると一致する授業のみ表示される */}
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

      {/* TODO [M4-T1] フィルターボタンで CLASS_LIST を実際に絞り込もう
          現在: ボタンを押しても表示が変わらない（selectedGrades 等は更新されるが使われていない）
          やること:
            1. この <div> の上に以下のコードを書く:
               const filtered = CLASS_LIST.filter((cls) => {
                 // selectedGrades が空 OR cls.grade が selectedGrades に含まれる
                 // ※ CLASS_LIST には grade がないので semester で代用してもよい
                 return true // ← この行を条件式に書き換える
               })
            2. CLASS_LIST.map(...) を filtered.map(...) に変える
          ヒント: 配列が空かどうかは array.length === 0 で確認できる
          ヒント: 含まれるかどうかは array.includes(値) で確認できる
          完成条件: '前期' ボタンを押すと前期の授業のみ表示される */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {CLASS_LIST.map((cls) => (
          <ClassCard key={cls.id} cls={cls} onClick={() => onSelectClass(cls)} />
        ))}
      </div>
    </main>
  )
}

// ─── 2. ClassSessions 画面 ───────────────────────────────────────

function ClassSessions({ cls, sessions, postedNotes, onSelectSession, onBack }) {
  return (
    <main className="flex-1 overflow-y-auto px-8 py-6">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700 mb-6"
      >
        <ChevronLeftIcon className="w-4 h-4" />
        授業一覧へ戻る
      </button>

      <div className="mb-6">
        {cls.tag && <p className="text-xs text-gray-400">{cls.tag}</p>}
        <h1 className="text-xl font-bold text-gray-900 mt-0.5">{cls.title}</h1>
        <p className="text-sm text-gray-400 mt-0.5">{cls.year}年度　{cls.semester}</p>
      </div>

      <div className="space-y-2">
        {sessions.map((session) => {
          const extra = postedNotes.filter(
            (n) => n.classId === cls.id && n.sessionId === session.id
          ).length

          return (
            <button
              key={session.id}
              type="button"
              onClick={() => onSelectSession(session)}
              className="w-full text-left px-4 py-3.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 hover:shadow-sm transition-all flex items-center justify-between group"
            >
              <div>
                <p className="font-bold text-sm text-gray-900">{session.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {session.date}
                  {extra > 0 && <span className="ml-2 text-purple-500">+{extra}件</span>}
                </p>
              </div>
              <ChevronRightIcon className="w-4 h-4 text-gray-300 group-hover:text-purple-400 transition-colors" />
            </button>
          )
        })}
      </div>
    </main>
  )
}

// ─── 3. ClassNotes 画面（タブ + マソンリーグリッド） ──────────────

function ClassNotes({ cls, session, postedNotes, bookmarkedNoteIds, onPost, onNoteClick, onBack }) {
  const [tab, setTab] = useState('new')

  const myNotes = postedNotes.filter(
    (n) => n.classId === cls.id && n.sessionId === session.id
  )
  const hasPosted = myNotes.length > 0

  const allNotes = [
    ...myNotes.map((n) => ({ ...n, h: 'h-52', bg: 'bg-purple-100' })),
    ...SAMPLE_NOTES,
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

      {/* タブ行 */}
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

      {/* マソンリーグリッド */}
      <div className="flex-1 overflow-y-auto p-4">
        {tab === 'likes' && !hasPosted ? (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400">
            <p className="font-bold text-gray-700">自分のノートを投稿しないと見られません</p>
            <p className="text-sm mt-2">この回にノートを投稿するといいね順で閲覧できます</p>
            <button
              type="button"
              onClick={onPost}
              className="mt-6 h-9 px-6 rounded-full bg-purple-500 text-white text-sm font-bold hover:bg-purple-600"
            >
              ノートを投稿する
            </button>
          </div>
        ) : displayed.length === 0 && tab === 'bookmarks' ? (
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
              <button
                key={note.id}
                type="button"
                onClick={() => onNoteClick(note)}
                className="break-inside-avoid mb-3 w-full block"
              >
                <div className={`w-full ${note.h} ${note.bg} rounded-lg`} />
              </button>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

// ─── 4. NoteDetail 画面 ──────────────────────────────────────────

function NoteDetail({ note, cls, isSaved, onToggleSave, onBack }) {
  const [liked, setLiked] = useState(false)
  const [showComments, setShowComments] = useState(true)

  const related = SAMPLE_NOTES.filter((n) => n.id !== note.id).slice(0, 5)

  return (
    <main className="flex-1 flex flex-col overflow-hidden">
      <ClassHeader cls={cls} activeTag={note.tag} />

      <div className="flex-1 overflow-y-auto">
        {/* 著者行 */}
        <div className="flex items-center px-4 py-4">
          <button
            type="button"
            onClick={onBack}
            className="mr-3 text-gray-500 hover:text-gray-700"
          >
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
          <div className="w-9 h-9 rounded-full bg-gray-300 mr-3 shrink-0" />
          <span className="font-bold text-gray-900 flex-1">{note.author}</span>
          <button
            type="button"
            onClick={onToggleSave}
            className={`transition-colors ${isSaved ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <BookmarkIcon saved={isSaved} className="w-5 h-5" />
          </button>
        </div>

        {/* 画像カルーセル（横スクロール） */}
        <div className="overflow-x-auto flex gap-3 px-4 pb-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`shrink-0 rounded-xl ${note.bg} w-[320px] h-[420px]`}
            />
          ))}
        </div>

        {/* アクション行 */}
        <div className="flex items-center gap-4 px-4 py-3 border-t border-gray-100">
          <button
            type="button"
            onClick={() => setLiked((v) => !v)}
            className={`flex items-center gap-1.5 transition-colors ${
              liked ? 'text-red-500' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <HeartIcon filled={liked} className="w-5 h-5" />
            {/* TODO [M4-T3] いいね数の表示を修正しよう
                現在の問題: liked が true のとき +1 されるが、もう一度押しても -1 されない
                現在のコード: note.likes + (liked ? 1 : 0)
                修正のヒント: liked が true なら +1、false なら 0 になるように条件式を変える
                確認方法: ハートを1回押すと +1、もう1回押すと元の数に戻ること */}
            <span className="text-sm">{note.likes + (liked ? 1 : 0)}</span>
          </button>
          <button type="button" className="text-gray-500 hover:text-gray-700">
            <CommentIcon className="w-5 h-5" />
          </button>
          <div className="flex-1" />
          <button type="button" className="text-gray-400 hover:text-gray-600">
            <DotsIcon className="w-5 h-5" />
          </button>
        </div>

        {/* コメント */}
        <div className="border-t border-gray-100">
          <button
            type="button"
            onClick={() => setShowComments((v) => !v)}
            className="w-full flex items-center justify-between px-4 py-3"
          >
            <span className="text-sm font-bold text-gray-900">
              コメント：{note.commentCount}件
            </span>
            <ChevronDownIcon
              className={`w-4 h-4 text-gray-400 transition-transform ${showComments ? '' : '-rotate-90'}`}
            />
          </button>

          {showComments && note.commentCount > 0 && (
            <div className="px-4 divide-y divide-gray-100 pb-2">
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
          )}
        </div>

        {/* 関連ノート */}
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

// ─── 5. PostModal（コンパクト投稿フォーム） ──────────────────────

function PostModal({ cls, session, onClose, onSubmit }) {
  const [selectedTags, setSelectedTags] = useState([])
  const [title, setTitle] = useState('')

  const toggleTag = (tag) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({
      id: `mine-${Date.now()}`,
      classId: cls.id,
      sessionId: session.id,
      author: 'me',
      tag: selectedTags[0] || '講義',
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
        {/* 上部: 閉じる + 授業ミニカード */}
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
              <p className="text-xs text-gray-400 mt-0.5">{cls.year}年度　{cls.semester}</p>
            </div>
          </div>
        </div>

        {/* フォーム */}
        <form onSubmit={handleSubmit} className="px-5 py-4">
          {/* タグ選択 */}
          <p className="text-sm font-bold text-gray-700 mb-2">ノートのタグ</p>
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

          {/* タイトル入力 */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="ノートタイトル"
            className="w-full text-2xl font-medium text-gray-800 placeholder-gray-300 border-none outline-none bg-transparent mb-2 py-1"
            required
          />
          {/* TODO [M5-T1] 文字数カウンターを追加しよう（3ステップ）
              【ステップA】入力欄の下に「現在の文字数 / 50」を表示する
                例: <p className="text-xs text-gray-400 text-right mb-4">{title.length} / 50</p>

              【ステップB】50文字を超えたら投稿ボタンを disabled にする
                <button disabled={title.length > 50 || !title.trim()} ...>
                disabled のときのスタイル例: opacity-50 cursor-not-allowed

              【ステップC】残り文字数が10以下になったらカウンターを赤くする
                ヒント: {title.length > 40 ? 'text-red-500' : 'text-gray-400'}
                のように className を条件で切り替える

              完成条件: 51文字以上入力すると投稿ボタンがグレーになり押せなくなる */}

          {/* 下部アクション */}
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
  const [view, setView] = useState('home') // 'home' | 'sessions' | 'notes' | 'notedetail'
  const [selectedClass, setSelectedClass] = useState(null)
  const [selectedSession, setSelectedSession] = useState(null)
  const [selectedNote, setSelectedNote] = useState(null)
  const [postedNotes, setPostedNotes] = useState([])
  const [bookmarkedNoteIds, setBookmarkedNoteIds] = useState(new Set())
  const [isPostOpen, setIsPostOpen] = useState(false)

  const toggleBookmark = (noteId) =>
    setBookmarkedNoteIds((prev) => {
      const next = new Set(prev)
      if (next.has(noteId)) next.delete(noteId)
      else next.add(noteId)
      return next
    })

  const [isYearOpen, setIsYearOpen] = useState(false)
  const [selectedYear, setSelectedYear] = useState(2026)

  const handleNavigate = (page) => {
    if (page === 'Home') {
      setView('home')
      setSelectedClass(null)
      setSelectedSession(null)
      setSelectedNote(null)
    }
    if (page === 'Post' && selectedClass && selectedSession) {
      setIsPostOpen(true)
    }
  }

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar
        currentPage={view === 'home' ? 'Home' : 'Home'}
        onNavigate={handleNavigate}
        isYearOpen={isYearOpen}
        onToggleYear={() => setIsYearOpen((v) => !v)}
        selectedYear={selectedYear}
        onSelectYear={setSelectedYear}
      />

      {view === 'home' && (
        <Home
          onSelectClass={(cls) => {
            setSelectedClass(cls)
            setView('sessions')
          }}
        />
      )}

      {view === 'sessions' && selectedClass && (
        <ClassSessions
          cls={selectedClass}
          sessions={SESSIONS_TEMPLATE}
          postedNotes={postedNotes}
          onSelectSession={(session) => {
            setSelectedSession(session)
            setView('notes')
          }}
          onBack={() => {
            setView('home')
            setSelectedClass(null)
          }}
        />
      )}

      {view === 'notes' && selectedClass && selectedSession && (
        <ClassNotes
          cls={selectedClass}
          session={selectedSession}
          postedNotes={postedNotes}
          bookmarkedNoteIds={bookmarkedNoteIds}
          onPost={() => setIsPostOpen(true)}
          onNoteClick={(note) => {
            setSelectedNote(note)
            setView('notedetail')
          }}
          onBack={() => setView('sessions')}
        />
      )}

      {view === 'notedetail' && selectedClass && selectedNote && (
        <NoteDetail
          note={selectedNote}
          cls={selectedClass}
          isSaved={bookmarkedNoteIds.has(selectedNote.id)}
          onToggleSave={() => toggleBookmark(selectedNote.id)}
          onBack={() => setView('notes')}
        />
      )}

      {isPostOpen && selectedClass && selectedSession && (
        <PostModal
          cls={selectedClass}
          session={selectedSession}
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
