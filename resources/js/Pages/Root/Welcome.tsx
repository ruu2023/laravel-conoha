import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TechStackChart } from "./components/tech-stack-chart";

type Post = {
    day: number;
    date: string;
    title: string;
    description?: string;
    features: string[];
    tags: string[];
    demoLink?: string;
    url: string;
};

type FeaturedApp = {
    name: string;
    desc: string;
    href: string;
    accent: string;
    tint: string;
    mono: string;
    // プレビュー画像があるアプリのみ。無ければmonoの2文字バッジで代用するので、
    // アプリを増やすたびにスクリーンショットを用意する必要はない。
    image?: string;
};

type IosApp = {
    name: string;
    subtitle: string;
    desc: string;
    url: string;
    icon: string;
    category: string;
    badge?: string;
    accent: string;
};

// 実際に完成・公開済みのアプリのみ。dockerfilesはまだ「準備中」のスタブなので
// 完成したら追加する。techpulse/zundamonはGoogleログイン制限があり、未許可の
// 訪問者を403に誘導してしまうためLPには載せない。
const FEATURED_APPS: FeaturedApp[] = [
    {
        name: "画像切り抜きツール",
        desc: "アップロード不要、ブラウザ内だけで完結する画像クロップツール。",
        href: "/imagecrop",
        accent: "#2563eb",
        tint: "#eff6ff",
        mono: "IC",
        image: "/imagecrop-preview.png",
    },
    {
        name: "Universal Draft App",
        desc: "文字数制限を自由に設定できる、ブラウザ自動保存メモ。",
        href: "/memo",
        accent: "#b8262c",
        tint: "#fef2f2",
        mono: "MD",
        image: "/memo-preview.png",
    },
    {
        name: "テキスト統計アプリ",
        desc: "文章を入力するだけで文字数・行数・読了時間をリアルタイム計算。",
        href: "/textstats",
        accent: "#7c3aed",
        tint: "#f5f3ff",
        mono: "TS",
        image: "/textstats-preview.png",
    },
    {
        name: "Quick Markdown",
        desc: "Markdownをライブプレビューしながら書ける、自動保存メモ。",
        href: "/quickmd",
        accent: "#3b82f6",
        tint: "#eff6ff",
        mono: "QM",
        image: "/quickmd-preview.png",
    },
    {
        name: "MyBatis 30分マスター講義",
        desc: "MyBatisの基礎を4ステップで学べる、進捗保存付きミニ講座。",
        href: "/mybatistutor",
        accent: "#4f46e5",
        tint: "#eef2ff",
        mono: "MB",
        image: "/mybatistutor-preview.png",
    },
    {
        name: "NEO DASH",
        desc: "クリックだけで遊べる、重力を操るワンボタン回避アクション。",
        href: "/gravitydash",
        accent: "#ef4444",
        tint: "#fef2f2",
        mono: "GD",
        image: "/gravitydash-preview.png",
    },
    {
        name: "YT_LOG.exe",
        desc: "YouTube動画を見ながら、タイムスタンプ付きでメモを記録。",
        href: "/ytlog",
        accent: "#0ea5e9",
        tint: "#f0f9ff",
        mono: "YT",
        image: "/ytlog-preview.png",
    },
    {
        name: "Debugging Tavern",
        desc: "セキュリティ・Git・パフォーマンスのクイズに挑むRPG風ミニゲーム。",
        href: "/debugtavern",
        accent: "#9333ea",
        tint: "#faf5ff",
        mono: "DT",
        image: "/debugtavern-preview.png",
    },
    {
        name: "Lyric Studio",
        desc: "歌詞を貼り付けて保存、iTunes検索でジャケット画像や曲情報を紐付け。",
        href: "/lyricstudio",
        accent: "#dc2626",
        tint: "#fef2f2",
        mono: "LS",
        image: "/lyricstudio-preview.png",
    },
];

// ヒーローのスマホ重ね表示は装飾目的なのでリンクなし(クリック可能な導線は
// 下のFeatured Appsに任せる)。HERO_POSITIONSの枠数(2つ)だけ使うので、
// 最初の2つの実アプリに固定する。
const HERO_APPS = FEATURED_APPS.slice(0, 2);

const HERO_POSITIONS = [
    { left: "40px", top: "30px", rot: "-6deg", dur: "5s", delay: "0s", z: 2 },
    { left: "190px", top: "0px", rot: "5deg", dur: "6s", delay: "0.4s", z: 3 },
];

function FeaturedAppCard({ app }: { app: FeaturedApp }) {
    return (
        // imagecrop/memoはInertiaページではなく独立したBladeページなので、
        // Inertiaの<Link>(SPA内遷移)ではなく普通の<a>で遷移する。<Link>で
        // 非Inertiaレスポンスに飛ぶと、Inertiaがその生HTMLをモーダル表示して
        // しまう(実際にページ遷移しない)。
        <a
            href={app.href}
            className="group flex flex-col items-center gap-4 rounded-3xl p-5 text-center no-underline transition-all duration-200 hover:-translate-y-1"
            style={{ backgroundColor: app.tint }}
        >
            <div
                className="w-36 -rotate-2 overflow-hidden rounded-[20px] border-4 border-white bg-white shadow-lg transition-transform duration-200 group-hover:rotate-0"
                style={{ boxShadow: `0 16px 30px -14px ${app.accent}66` }}
            >
                {app.image ? (
                    <img
                        src={app.image}
                        alt={`${app.name}のスクリーンショット`}
                        className="aspect-[3/5] w-full object-cover object-top"
                    />
                ) : (
                    <div
                        className="flex aspect-[3/5] w-full items-center justify-center text-3xl font-extrabold text-white"
                        style={{ background: `linear-gradient(160deg, ${app.accent}, ${app.accent}cc)` }}
                    >
                        {app.mono}
                    </div>
                )}
            </div>
            <div>
                <div className="mb-1 text-base font-bold" style={{ color: app.accent }}>
                    {app.name}
                </div>
                <div className="text-xs leading-relaxed text-neutral-600">{app.desc}</div>
            </div>
            <div
                className="mt-auto inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-white"
                style={{ backgroundColor: app.accent }}
            >
                試してみる →
            </div>
        </a>
    );
}

const IOS_APPS: IosApp[] = [
    {
        name: "今日のTop3",
        subtitle: "3つだけ達成するToDo",
        desc: "1日に登録できるタスクは最大3件だけ。本当に大事なことだけに絞って迷わず動き、タスク完了時には全力で褒めてくれるシンプルなToDoアプリ。",
        url: "https://apps.apple.com/jp/app/%E4%BB%8A%E6%97%A5%E3%81%AEtop3/id6802238719",
        icon: "/top3-icon.jpg",
        category: "仕事効率化",
        badge: "イチオシ",
        accent: "#f59e0b",
    },
    {
        name: "SpendSnap",
        subtitle: "サッと家計簿",
        desc: "「買い物したら金額だけすぐ記録」。GPS位置情報を自動で残し、支出の場所と金額をストレスなく記録できる超シンプル家計簿。",
        url: "https://apps.apple.com/jp/app/spendsnap-%E3%82%B5%E3%83%83%E3%81%A8%E5%AE%B6%E8%A8%88%E7%B0%BF/id6804364208",
        icon: "/spendsnap-icon.jpg",
        category: "ファイナンス",
        accent: "#10b981",
    },
    {
        name: "VoiceBooker",
        subtitle: "声で残す読書メモ",
        desc: "本の感想を声で話すだけで自動文字起こし。Google Books連携で表紙や著者情報を紐付け、読みっぱなしを防ぐ音声読書メモアプリ。",
        url: "https://apps.apple.com/jp/app/voicebooker/id6800273357",
        icon: "/voicebooker-icon.jpg",
        category: "ブック",
        accent: "#8b5cf6",
    },
];

function IosAppCard({ app }: { app: IosApp }) {
    return (
        <div className="group relative flex flex-col rounded-3xl border border-black/10 bg-white p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_-8px_rgba(0,0,0,0.12)]">
            <div className="mb-4 flex items-start justify-between gap-4">
                <img
                    src={app.icon}
                    alt={`${app.name}のアプリアイコン`}
                    className="size-16 rounded-[18px] border border-black/10 object-cover shadow-md transition-transform duration-200 group-hover:scale-105"
                />
                <div className="flex flex-col items-end gap-1.5">
                    {app.badge && (
                        <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                            ★ {app.badge}
                        </span>
                    )}
                    <span className="inline-flex items-center rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-medium text-neutral-600">
                        {app.category}
                    </span>
                    <span className="text-[10px] font-medium text-neutral-400">iOS 17+ · 無料</span>
                </div>
            </div>
            <div className="mb-2">
                <h3 className="m-0 text-lg font-bold text-neutral-900 group-hover:text-neutral-700">
                    {app.name}
                </h3>
                <p className="m-0 text-xs font-semibold" style={{ color: app.accent }}>
                    {app.subtitle}
                </p>
            </div>
            <p className="m-0 mb-6 text-xs leading-relaxed text-neutral-600 line-clamp-3">
                {app.desc}
            </p>
            <div className="mt-auto pt-2">
                <a
                    href={app.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-neutral-900 px-4 py-2.5 text-xs font-semibold text-white no-underline transition-all duration-150 hover:bg-neutral-800 hover:shadow-md"
                >
                    <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 7.17c.61-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.63 1.34-.56.64-1.04 1.69-.91 2.71 1.01.08 2.01-.48 2.62-1.2z" />
                    </svg>
                    <span>App Store で見る</span>
                    <span className="text-neutral-400">↗</span>
                </a>
            </div>
        </div>
    );
}

function PostGridCard({ post }: { post: Post }) {
    const accent = post.day % 2 === 0 ? "#2563eb" : "#7c3aed";
    return (
        <a
            href={post.url}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col gap-2.5 rounded-2xl border border-black/10 bg-white p-4 no-underline transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-10px_rgba(20,20,30,0.18)]"
        >
            <div
                className="flex size-9 items-center justify-center rounded-[10px] text-xs font-bold text-white"
                style={{ backgroundColor: accent }}
            >
                {String(post.day).padStart(3, "0")}
            </div>
            <div className="line-clamp-1 text-[13.5px] font-bold text-neutral-900">{post.title}</div>
            <div className="line-clamp-2 text-xs leading-snug text-neutral-500">
                {post.description || "制作の詳細はXをチェック"}
            </div>
            <div className="mt-auto text-xs font-semibold" style={{ color: accent }}>
                見る →
            </div>
        </a>
    );
}

export default function Welcome({ posts }: { posts: Post[] }) {
    const [appsShown, setAppsShown] = useState(20);
    const visiblePosts = posts.slice(0, appsShown);
    const hasMoreApps = appsShown < posts.length;

    return (
        <div className="relative min-h-screen overflow-x-hidden bg-[oklch(99%_0.003_250)] text-[oklch(22%_0.02_260)]">
            {/* Header */}
            <header className="sticky top-0 z-40 border-b border-[oklch(90%_0.005_260)] bg-[oklch(99%_0.003_250)]/85 backdrop-blur-md">
                <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
                    <a href="#top" className="flex items-center gap-2.5 text-base font-bold tracking-tight text-inherit no-underline">
                        <span className="flex size-[30px] items-center justify-center rounded-[9px] bg-gradient-to-br from-[#2563eb] to-[#7c3aed] text-[11px] font-extrabold text-white">
                            100
                        </span>
                        100 Days Challenge
                    </a>
                    <div className="flex items-center gap-6">
                        <nav className="hidden gap-8 text-sm font-medium text-neutral-500 sm:flex">
                            <a href="#top" className="text-inherit no-underline hover:text-neutral-900">
                                ホーム
                            </a>
                            <a href="#ios-apps" className="text-inherit no-underline hover:text-neutral-900">
                                iOSアプリ
                            </a>
                            <a href="#featured" className="text-inherit no-underline hover:text-neutral-900">
                                おすすめWeb
                            </a>
                            <a href="#all-apps" className="text-inherit no-underline hover:text-neutral-900">
                                すべてのアプリ
                            </a>
                            <a href="#about" className="text-inherit no-underline hover:text-neutral-900">
                                チャレンジについて
                            </a>
                        </nav>
                        <a
                            href="https://x.com/ruu_web"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="X (旧Twitter)"
                            className="flex size-8 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
                        >
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </header>

            {/* Hero */}
            <section
                id="top"
                className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 pb-14 pt-20 md:grid-cols-[1.1fr_0.9fr] md:pt-[88px]"
                style={{
                    background:
                        "radial-gradient(ellipse 900px 500px at 20% 0%, oklch(96% 0.02 280 / 0.6), transparent)",
                    animation: "lpFadeUp 0.7s ease both",
                }}
            >
                <div>
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[oklch(96%_0.015_250)] px-3.5 py-1.5 text-[13px] font-semibold text-[oklch(45%_0.12_250)]">
                        個人開発チャレンジ · Day 100/100
                    </div>
                    <h1 className="m-0 mb-5 text-[40px] font-extrabold leading-[1.15] tracking-tight md:text-[52px]">
                        100日で100個の
                        <br />
                        アプリを作りました。
                    </h1>
                    <p className="m-0 mb-8 max-w-[480px] text-lg leading-relaxed text-neutral-500">
                        アイデアを形にする毎日。
                        <br />
                        その中から、実際に使ってほしいアプリを公開しています。
                    </p>
                    <a
                        href="#featured"
                        className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-[#2563eb] to-[#7c3aed] px-6.5 py-3.5 text-[15px] font-semibold text-white no-underline transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgba(20,20,30,0.35)]"
                    >
                        ▶ 今すぐアプリを試してみる
                    </a>
                    <div className="mt-12 flex gap-8">
                        <div>
                            <div className="text-2xl font-extrabold text-[#2563eb]">100</div>
                            <div className="text-[13px] text-neutral-500">Apps</div>
                        </div>
                        <div>
                            <div className="text-2xl font-extrabold text-[#7c3aed]">100</div>
                            <div className="text-[13px] text-neutral-500">Days</div>
                        </div>
                        <div>
                            <div className="text-2xl font-extrabold text-[#5b3fc0]">∞</div>
                            <div className="text-[13px] text-neutral-500">Ideas</div>
                        </div>
                    </div>
                </div>

                <div className="relative hidden h-[460px] md:block">
                    {HERO_APPS.map((app, i) => (
                        <div
                            key={app.href}
                            className="absolute w-[190px] overflow-hidden rounded-[26px] border-[6px] border-white bg-white shadow-[0_20px_40px_-16px_rgba(20,20,30,0.3)]"
                            style={{
                                left: HERO_POSITIONS[i].left,
                                top: HERO_POSITIONS[i].top,
                                zIndex: HERO_POSITIONS[i].z,
                                // @ts-expect-error custom property consumed by lpFloatY
                                "--r": HERO_POSITIONS[i].rot,
                                animation: `lpFloatY ${HERO_POSITIONS[i].dur} ease-in-out infinite`,
                                animationDelay: HERO_POSITIONS[i].delay,
                            }}
                        >
                            <img
                                src={app.image}
                                alt={`${app.name}のスクリーンショット`}
                                className="aspect-[3/5] w-full object-cover object-top"
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Apps */}
            <section id="featured" className="mx-auto max-w-[1200px] px-6 pb-6 pt-16">
                <div className="mb-11 text-center">
                    <h2 className="m-0 mb-3 text-[34px] font-extrabold tracking-tight">🚀 おすすめWebアプリ</h2>
                    <p className="m-0 text-base text-neutral-500">特に使ってほしいアプリをピックアップしました。</p>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {FEATURED_APPS.map((app) => (
                        <FeaturedAppCard key={app.href} app={app} />
                    ))}
                </div>
            </section>

            {/* iOS Apps */}
            <section id="ios-apps" className="mx-auto max-w-[1200px] px-6 pb-6 pt-20">
                <div className="mb-11 text-center">
                    <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
                        <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 7.17c.61-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.63 1.34-.56.64-1.04 1.69-.91 2.71 1.01.08 2.01-.48 2.62-1.2z" />
                        </svg>
                        <span>App Store 配信中</span>
                    </div>
                    <h2 className="m-0 mb-3 text-[34px] font-extrabold tracking-tight">📱 iOS Apps</h2>
                    <p className="m-0 text-base text-neutral-500">App Storeにて公開中のネイティブアプリ。日々のタスクや読書、支出管理を身軽にするツールたち。</p>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {IOS_APPS.map((app) => (
                        <IosAppCard key={app.url} app={app} />
                    ))}
                </div>
            </section>

            {/* All Apps preview */}
            <section id="all-apps" className="mx-auto max-w-[1200px] px-6 pb-6 pt-20">
                <div className="mb-10 text-center">
                    <h2 className="m-0 mb-3 text-[30px] font-extrabold tracking-tight">All Apps</h2>
                    <p className="m-0 text-[15px] text-neutral-500">100日間の制作ログから、最近の取り組みを一部紹介。</p>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                    {visiblePosts.map((post) => (
                        <PostGridCard key={post.day} post={post} />
                    ))}
                </div>
                {hasMoreApps && (
                    <div className="mt-7 flex justify-center">
                        <Button
                            variant="outline"
                            size="lg"
                            className="rounded-full"
                            onClick={() => setAppsShown((n) => n + 100)}
                        >
                            他のアプリも見る(全{posts.length}個) ↓
                        </Button>
                    </div>
                )}
            </section>

            {/* About */}
            <section id="about" className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 py-24 md:grid-cols-[0.8fr_1.2fr]">
                <div className="h-[280px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#2563eb]/10 via-[#7c3aed]/10 to-[#b8262c]/10">
                    <img
                        src="/about-illustration.png"
                        alt="開発者のイラスト"
                        className="size-full object-cover"
                    />
                </div>
                <div>
                    <h2 className="m-0 mb-5 text-[28px] font-extrabold tracking-tight">100日チャレンジについて</h2>
                    <p className="m-0 mb-3.5 text-base leading-[1.9] text-neutral-600">
                        毎日ひとつ、アイデアを思いついたらすぐに形にする。完璧じゃなくてもいい。まず作ってみる。
                    </p>
                    <p className="m-0 mb-3.5 text-base leading-[1.9] text-neutral-600">
                        便利なもの、ニッチなもの、実験的なもの、失敗したもの。100個作ってみることで、どんなアプリが本当に使われるのかを探しました。
                    </p>
                    <p className="m-0 text-base leading-[1.9] text-neutral-600">このチャレンジは、まだ続いています。</p>
                </div>
            </section>

            <section className="mx-auto max-w-[1200px] px-6 pb-24">
                <div className="mb-10 text-center">
                    <h2 className="m-0 mb-3 text-[30px] font-extrabold tracking-tight">🛠️ 100日間の使用技術</h2>
                    <p className="m-0 text-[15px] text-neutral-500">GitHubリポジトリの言語構成から見る、100日間で触った技術たち。</p>
                </div>
                <div className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
                    <TechStackChart />
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-[oklch(90%_0.005_260)] px-6 py-10">
                <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 text-[13px] text-neutral-500 sm:flex-row">
                    <div>© 2026 ruu2023 · 100 Days Challenge</div>
                    <div>Made one app at a time.</div>
                </div>
            </footer>
        </div>
    );
}
