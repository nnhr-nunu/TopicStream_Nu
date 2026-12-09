import type { ResolvingMetadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { cfBeaconToken } from "@/lib/cf-beacon";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata(_: unknown, parent: ResolvingMetadata) {
  return pageMetadata(parent, {
    path: "/privacy",
    title: "プライバシーポリシー | TopicStream(ぬ)",
    description: "TopicStream(ぬ)の広告・Cookie・保存データの扱いについて。",
  });
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-base font-semibold tracking-tight">{title}</h2>
      <div className="space-y-2 text-sm leading-relaxed">{children}</div>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="break-all text-primary underline-offset-2 hover:underline"
    >
      {children}
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-2xl flex-col gap-4 px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">プライバシーポリシー</h1>

      <div className="space-y-6 rounded-xl border border-border bg-card p-4 text-foreground">
        <Section title="ブラウザに保存されるもの">
          <p>
            作成したマップ、ハート（♡）を付けた話題やマップ、付箋、ニックネーム、設定（自分で入れた AI キーを含む）、自分の話題の記録（トピック図鑑の「自分の記録」）、NOW
            にした話題の履歴（設定の「話した話題のまとめ」）は、お使いのブラウザの localStorage
            に保存されます。ニックネームは任意で、本名を入れる必要はありません。
          </p>
        </Section>

        <Section title="サーバーに送られるもの">
          <p>次の機能を使ったときは、内容が運営者のサーバーに送られます。</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              話題の生成：入力したキーワードや話題の文言が、生成 AI（Google Gemini API）に送られます。Google
              による取り扱いは Google の規約に従います。
            </li>
            <li>人気のトピックの集計：始めたお題や広げた話題の文言が、集計のために送られます。</li>
            <li>
              トピック図鑑：AI が話題を作ったとき、そのキーワードと出てきた話題が名前なしで記録され、ほかの人の候補や
              <Link href="/topics/" className="underline underline-offset-2">
                トピック図鑑
              </Link>
              に使われます。話題に ♡ を付けたり選んだり書き直したり「ずれている」の印を付けたりしたときも、その話題の文言と回数を名前なしで記録します。お悩み相談・アイデア出しなど雑談以外のモードの内容も、モードごとに分けて同じように記録・公開されます。「具体化」で出た答えも同じように記録します。付箋の中身は記録しません。URL・メールアドレス・電話番号などを含む言葉は記録しません。
            </li>
            <li>
              「いっしょに見る」やテーマの公開：共有したマップとニックネームが保存され、URL を知っている人が見られます。
            </li>
            <li>
              みんなが作った話題マップ：最初の話題からもう一歩広げたマップは、付箋を外したカードの文言だけが名前なしで保存され、「みんなが作った話題マップ」に載ることがあります。URL・メールアドレス・電話番号などを含むマップは載せません。
            </li>
            <li>
              自分の AI キー：設定に自分の Gemini のキーを入れたときは、話題を作るたびにそのキーが運営者のサーバーを通って Google
              へ送られます。サーバーには保存しません。
            </li>
            <li>
              別の端末へ引き継ぐ：引き継ぎコードを作ると、マップ（付箋を含む）とハートを付けた話題を、お使いのブラウザの中でコードを使って暗号化してから、15
              分だけサーバーに預けます。コードはサーバーに送らないので、運営者は中身を読めません。
            </li>
            <li>
              配信一覧：配信 URL を貼った配信は、その配信のタイトル・チャンネル名・URL が一覧に載ります（配信が終わっても載ります）。
            </li>
          </ul>
          <p>マップは公開されることがあるので、個人情報は書かないでください。</p>
        </Section>

        <Section title="広告について">
          <p>
            当ツールは第三者配信の広告サービス「Google AdSense」を利用しています。Google
            などの第三者配信事業者は Cookie を使用して、ユーザーが当サイトや他のサイトに過去にアクセスした際の情報に基づいて広告を配信します。
          </p>
          <p>
            Google が広告 Cookie を使用することにより、ユーザーが当サイトや他のサイトにアクセスした際の情報に基づいて、Google
            やそのパートナーが適切な広告をユーザーに表示できます。
          </p>
          <p>
            パーソナライズ広告は
            <ExternalLink href="https://adssettings.google.com/">Google の広告設定</ExternalLink>
            で無効にできます。また、
            <ExternalLink href="https://www.aboutads.info/">www.aboutads.info</ExternalLink>
            にアクセスすれば、第三者配信事業者の Cookie を無効にできます。
          </p>
          <p>
            Google によるデータの利用については
            <ExternalLink href="https://policies.google.com/technologies/partner-sites">
              Google のポリシーと規約
            </ExternalLink>
            をご覧ください。
          </p>
          <p>広告は、ホーム・みんなが作った話題マップ・トピック図鑑（お題ごとのページを含む）・使い方のページにのみ表示され、配信用のオーバーレイには表示されません。</p>
        </Section>

        {cfBeaconToken && (
          <Section title="アクセス解析について">
            <p>
              どれだけ使われているかを知って当ツールをよくするため、Cloudflare 社のアクセス解析「Cloudflare Web Analytics」を使っています。Cookie
              を使わず、人を見分けません。ページを開くと、開いたページ・来る前のサイト・国・端末と OS とブラウザの種類・表示の速さが、お使いのブラウザから
              Cloudflare 社に送られます。Cloudflare 社による扱いは、同社の
              <ExternalLink href="https://www.cloudflare.com/privacypolicy/">プライバシーポリシー</ExternalLink>
              に従います。配信用のオーバーレイでは使いません。
            </p>
          </Section>
        )}

        <Section title="お問い合わせ">
          <p>
            ご質問は X（<ExternalLink href="https://x.com/nnhr_nunu">@nnhr_nunu</ExternalLink>）の DM までお願いします。
          </p>
        </Section>

        <p className="text-xs text-muted-foreground">制定日：2026年9月25日</p>
      </div>

      <p className="text-center text-sm">
        <Link href="/" className="text-primary underline-offset-2 hover:underline">
          ← TopicStream(ぬ)に戻る
        </Link>
      </p>
    </div>
  );
}
