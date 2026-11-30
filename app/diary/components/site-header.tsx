import Link from "next/link";
import { currentDiaryPricing, formatDiaryYen } from "@/lib/diary/pricing";

export function DiaryHeader({ active = "home" }: { active?: "home" | "services" | "request" }) {
  return (
    <>
      <a className="diary-v2-skip" href="#diary-main">本文へスキップ</a>
      <header className="diary-v2-header">
        <div className="diary-v2-header-inner">
          <Link className="diary-v2-brand" href="/diary" aria-label="DEAI FOOD PR トップページ">
            <span className="diary-v2-brand-symbol" aria-hidden="true">D</span>
            <span>DEAI FOOD PR <small>掲載メディア：グルメ日誌</small></span>
          </Link>
          <nav className="diary-v2-nav" aria-label="DEAI FOOD PR サイトメニュー">
            <Link href="/diary/pr">PRのご依頼</Link>
            <Link href="/diary#work">Instagram実績</Link>
            <Link href="/diary/services" aria-current={active === "services" ? "page" : undefined}>プランと料金</Link>
            <Link href="/diary#flow">ご依頼の流れ</Link>
          </nav>
          <Link className="diary-v2-header-cta" href="/diary/request?intent=consultation" aria-current={active === "request" ? "page" : undefined}>
            無料で相談する <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>
    </>
  );
}

export function DiaryMobileCTA() {
  const price = currentDiaryPricing();
  return (
    <aside className="diary-v2-mobile-cta" aria-label="PRのご相談">
      <span><strong>フィード1投稿 {formatDiaryYen(price.amountYen)}</strong><small>相談・見積もり無料</small></span>
      <Link href="/diary/request?intent=consultation">相談する <span aria-hidden="true">↗</span></Link>
    </aside>
  );
}
