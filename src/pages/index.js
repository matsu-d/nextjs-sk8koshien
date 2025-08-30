// pages/index.js
import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white min-h-screen overflow-x-hidden">

  {/* Navigation */}
      <header className="fixed w-full bg-transparent z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
          {/* ロゴ */}
          <a href="#top" className="flex items-center">
            <Image
              src="/sklogo.png"
              alt="九州スケゲー甲子園 ロゴ"
              width={100}
              height={100}
              className="rounded-full"
            />
          </a>
        </div>
      </header>
 {/* Hero */}
      <section
        id="top"
        className="text-center py-32 px-6 relative bg-cover bg-center"
        style={{ backgroundImage: "url('/taikai.jpg')" }}
      >
        {/* 黒の半透明オーバーレイ */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* コンテンツ */}
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-white">
            九州スケートゲーム甲子園 2025
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-8">
            九州各地のスケーターが集い、No.1 の座をかけて競う熱きトーナメント。
            スケートボードの新たな歴史がここから始まる！
          </p>
          <a
            href="#about"
            className="inline-block bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-bold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition transform"
          >
            詳細を見る
          </a>
        </div>
      </section>



      <div className="max-w-6xl mx-auto px-6 py-16 space-y-24">
        {/* 大会概要 */}
        <section id="about">
          <h2 className="text-3xl font-bold mb-6 border-b border-gray-700 pb-2">
            大会概要
          </h2>
          <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
            <p className="mb-4">
              「九州スケートゲーム甲子園」は、トーナメント形式のバトルコンテスト。
              九州各地のスケーターが技を競い合い、No.1 の座をかけて戦います！
            </p>
            <p>
              来場者の方々にスケートボードの魅力を伝え、世代を超えて友達作りができる
              イベントを目指しています。初心者でも参加しやすい競技内容になっています。
            </p>
          </div>
        </section>

        {/* 競技ルール */}
        <section>
          <h2 className="text-3xl font-bold mb-6 border-b border-gray-700 pb-2">
            競技ルール
          </h2>
          <div className="grid  gap-6">
            <div className="bg-gray-800 p-6 rounded-2xl shadow-md">
              <ul className="space-y-3 list-disc list-inside text-gray-300">
                <li>
                  トーナメント形式勝ち上がり戦、各開催地の上位4名が最終決戦へ進出
                </li>
                <li>
                  キッズクラスはポイント制、3戦の合計ポイント上位12名が決勝進出
                </li>
                <li>
                  準決勝までは3ミスまで、決勝は5ミス（最終決戦は予選からすべて5ミス）
                </li>
              </ul>
            </div>
          </div>
        </section>

{/* 開催地 */}
<section className="mt-20">
  <h2 className="text-3xl font-bold mb-6 border-b border-gray-700 pb-2">
    開催地
  </h2>
  <div className="grid md:grid-cols-2 gap-8">
    {[
      {
        title: "第一戦 STANCE SKATE PARK（佐賀県唐津市）",
        date: "3月9日 / 9:00～23:00",
        info: "責任者：宮崎 健太 / 屋内型スケートパーク、小学生スクールあり",
        img: "/park1.jpg",
        link: "https://stance-sb.jp/",
      },
      {
        title: "第二戦 JUSTICE village（福岡県糟屋郡）",
        date: "6月中旬 / 6:00～23:00",
        info: "責任者：上田 つぶら / 初心者～上級者対応、スノーボーダー利用可",
        img: "/park2.jpg",
        link: "https://justicevillage08.wixsite.com/justicevillage",
      },
      {
        title: "第三戦 Threepeace skate park（熊本県玉名市）",
        date: "10月初旬 / 11:00～17:00",
        info: "責任者：川端 崇臣 / 熊本県北部唯一のスケートパーク、屋内ミニランプあり",
        img: "/park3.jpg",
        link: "https://www.instagram.com/threepeace_sk8park_official/",
      },
      {
        title: "決勝戦 GRAVITY FUKUOKA（福岡市）",
        date: "10月下旬 / 15:00～22:00",
        info: "責任者：川端 崇臣 / 市内数少ない屋内スケートパーク、ショップ併設",
        img: "/park4.jpg",
        link: "https://www.gravityfukuoka.com/",
      },
    ].map((event, idx) => (
      <a
        key={idx}
        href={event.link}
        target="_blank"
        rel="noopener noreferrer"
        className="relative rounded-2xl overflow-hidden shadow-lg hover:scale-[1.03] transition h-64 flex items-end group"
        style={{
          backgroundImage: `url(${event.img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* 半透明の黒レイヤー */}
        <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition"></div>

        {/* テキストコンテンツ */}
        <div className="relative z-10 p-6 text-white">
          <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
          <p className="text-sm text-gray-200">{event.date}</p>
          <p className="text-sm text-gray-300 mt-2">{event.info}</p>
        </div>
      </a>
    ))}
  </div>
</section>


{/* 協賛企業 */}
<section className="mt-20">
  <h2 className="text-3xl font-bold mb-6 border-b border-gray-700 pb-2">
    協賛企業
  </h2>
  <div className="bg-gray-800 rounded-2xl p-6 shadow-lg flex flex-col md:flex-row items-center gap-6">
    <a
      href="https://www.eishin2007.jp/"
      target="_blank"
      rel="noopener noreferrer"
      className="flex-shrink-0"
    >
      <Image
        src="/sponsor__logo.jpg"
        alt="永伸 ロゴ"
        width={400}
        height={500}
        className="rounded-lg shadow-md bg-white p-2"
      />
    </a>
    <div>
      <h3 className="text-l font-semibold mb-2">
        熊本の公共工事・エクステリア・民間建築・不動産は永伸へ。<br />
        地域の人々に貢献できるサービスを目指します。
      </h3>
      <p className="text-gray-300">
        永伸では公共事業、エクステリア事業、民間建築事業、不動産事業と様々な事業に携わらせていただいております。
              </p>
    </div>
  </div>
</section>


        {/* 協賛 */}
        <section>
          <h2 className="text-3xl font-bold mb-6 border-b border-gray-700 pb-2">
            協賛・スポンサー募集
          </h2>
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-6 shadow-md">
            <p className="mb-4">
              ご協賛いただいた企業様には以下の特典があります：
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 mb-4">
              <li>公式SNSでの紹介</li>
              <li>公式ポスター・Webサイトにロゴ掲載</li>
              <li>大会会場での広告掲示</li>
            </ul>
            <h3 className="text-xl font-semibold mb-2">協賛プラン</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>ゴールドスポンサー（ロゴ大掲載・SNS投稿5回）</li>
              <li>シルバースポンサー（ロゴ中掲載・SNS投稿3回）</li>
              <li>ブロンズスポンサー（ロゴ小掲載・SNS投稿1回）</li>
            </ul>
          </div>
        </section>

{/* CTA */}
<section className="text-center">
  <h2 className="text-3xl font-bold mb-6">お問い合わせ</h2>
  <p className="mb-6">
    エントリーやスポンサーに関するご質問は
    <br />
    公式Instagramからお願いいたします。
  </p>
  <a
    href="https://www.instagram.com/skate_game_koshien/"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-bold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition transform"
  >
    お問い合わせはこちら
  </a>
</section>
      </div>

      {/* Footer */}
      <footer className="text-center mt-20 py-6 text-sm text-gray-500 border-t border-gray-800">
        © 2025 九州スケゲー甲子園
      </footer>
    </main>
  );
}
