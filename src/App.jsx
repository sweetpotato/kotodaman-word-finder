import { OverlayTrigger, Tab, Tabs, Tooltip } from 'react-bootstrap'
import { countWords } from './utils/dict'
import TabPaneSearch from './TabPaneSearch'
import TabPaneDeck from './TabPaneDeck'

function App() {
  return (
    <>
      <h1 className="m-2">CGコトダマン ことば検索</h1>
      <Tabs defaultActiveKey="search">
        <Tab eventKey="search" title="検索">
          <TabPaneSearch />
        </Tab>
        <Tab eventKey="deck" title="デッキ">
          <TabPaneDeck />
        </Tab>
        <Tab eventKey="help" title="ヘルプ" className="m-2">
          <h2>これは何？</h2>
          <p>
            <a href="https://www.daiso-syuppan.com/kotodaman/">
              カードゲームコトダマン
            </a>
            向けの<b>非公式</b>
            のウェブアプリです。場と手札のひらがなを入力すると、それらで作れることばを探します。
          </p>
          <p>
            辞書は「
            <a href="https://kotononomicon.vercel.app/">ことののみこん</a>
            」さんの
            <a href="https://github.com/kotodaman-unofficial">プロジェクト</a>で
            <a href="https://github.com/kotodaman-unofficial/dictionary">
              公開されているもの
            </a>
            を使っています。公式アプリゲームのコトダマン内で使える「ことば検索」とはヒットすることばが異なる可能性があることにご注意ください。
          </p>
          <p>
            ことばの数
            <OverlayTrigger
              overlay={(props) => (
                <Tooltip {...props}>
                  カードゲームコトダマンの標準的なデッキでは作れないことば
                  (例：しんかんせん、てにをは) はあらかじめ除外しています。
                </Tooltip>
              )}
            >
              <span>ℹ️</span>
            </OverlayTrigger>
            : {countWords()}
          </p>
          <h2>連絡先</h2>
          <h3>リポジトリ</h3>
          <p>
            <a href="https://github.com/sweetpotato/kotodaman-word-finder">
              https://github.com/sweetpotato/kotodaman-word-finder
            </a>
          </p>
          <h3>メールアドレス</h3>
          <p>
            すいーとポテト &lt;sweetpotato DOT quarter PLUS github AT gmail DOT
            com&gt;
          </p>
        </Tab>
      </Tabs>
    </>
  )
}

export default App
