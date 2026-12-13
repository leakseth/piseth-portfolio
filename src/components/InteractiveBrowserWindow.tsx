"use client";

import { useState } from "react";
import { Check, CheckCircle2, Clock, Copy, Lock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useToast } from "@/context/ToastContext";
import { copyToClipboard } from "@/lib/clipboard";

const SPRING_BOOT_SNIPPET = `@RestController
@RequestMapping("/api/v1/payments")
@RequiredArgsConstructor
public class PaymentController {

  private final KhqrGatewayService khqrService;

  @PostMapping("/khqr/verify")
  public ResponseEntity<PaymentReceipt> verifyKhqr(
      @Valid @RequestBody KhqrWebhookPayload payload) {

    PaymentReceipt receipt = khqrService.verifyAndSettle(
      payload.transactionId(),
      payload.md5Hash()
    );

    return ResponseEntity.ok(receipt); // 22.4 ms · Pooled Postgres (14ms)
  }
}`;

const LARAVEL_SNIPPET = `<?php
namespace App\\Http\\Controllers\\Api;

use App\\Http\\Requests\\TransferStockRequest;
use App\\Services\\BranchInventoryService;
use Illuminate\\Http\\JsonResponse;

final class InventoryController extends Controller
{
  public function transfer(
    TransferStockRequest $request,
    BranchInventoryService $inventory
  ): JsonResponse {
    $ledger = $inventory->transferBetweenBranches($request->validated());

    return response()->json([
      'status' => 'settled',
      'branch_sync' => $ledger->only(['from_branch', 'to_branch', 'sku_count']),
    ], 200);
  }
}`;

export function InteractiveBrowserWindow() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const [codeLang, setCodeLang] = useState<"spring" | "laravel">("spring");
  const [poolingEnabled, setPoolingEnabled] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);

  const activeSnippet =
    codeLang === "spring" ? SPRING_BOOT_SNIPPET : LARAVEL_SNIPPET;

  const handleCopyCode = async () => {
    const ok = await copyToClipboard(activeSnippet);
    if (ok) {
      setCopiedCode(true);
      showToast("REST endpoint snippet copied", "success");
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div className="overflow-hidden rounded-[22px] border border-line bg-[#F7F7F8] shadow-[0_20px_50px_-14px_rgba(17,17,17,0.08)] transition-colors dark:bg-[#14171F] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
      {/* Minimal macOS Browser Chrome Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-5">
        {/* Monochrome Muted Gray Window Dots */}
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D1D5DB] dark:bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D1D5DB] dark:bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D1D5DB] dark:bg-white/20" />
        </div>

        {/* Center Crisp White Rounded-LG URL Pill with Green Lock */}
        <div className="order-3 flex w-full items-center justify-center gap-2 rounded-lg border border-line bg-card px-3.5 py-1.5 text-xs font-medium text-ink-secondary shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:order-2 sm:w-auto sm:min-w-60">
          <Lock
            className="h-3.5 w-3.5 shrink-0 text-[#15803D] dark:text-brand-emerald"
            aria-hidden="true"
          />
          <span className="truncate">{t.browser.url}</span>
        </div>

        {/* Right Text-Only Preview | Code Segmented Toggle */}
        <div
          role="tablist"
          aria-label="System showcase view"
          className="order-2 inline-flex items-center rounded-lg bg-[#EFEFF1] p-1 sm:order-3 dark:bg-white/[0.06]"
        >
          <button
            type="button"
            role="tab"
            id="tab-preview"
            aria-selected={activeTab === "preview"}
            aria-controls="panel-preview"
            onClick={() => setActiveTab("preview")}
            className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-all ${
              activeTab === "preview"
                ? "bg-card text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            {t.browser.previewTab}
          </button>
          <button
            type="button"
            role="tab"
            id="tab-code"
            aria-selected={activeTab === "code"}
            aria-controls="panel-code"
            onClick={() => setActiveTab("code")}
            className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-all ${
              activeTab === "code"
                ? "bg-card text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            {t.browser.codeTab}
          </button>
        </div>
      </div>

      {/* Preview Body: 3 Pure Minimalist White Cards */}
      {activeTab === "preview" ? (
        <div
          id="panel-preview"
          role="tabpanel"
          aria-labelledby="tab-preview"
          className="grid grid-cols-1 gap-5 p-5 sm:p-7 md:grid-cols-3"
        >
          {/* Card 1: API Latency */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-card p-6 shadow-[0_4px_16px_-4px_rgba(17,17,17,0.04)]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-medium text-ink-secondary">
                {t.browser.apiLatency}
              </span>
              <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D] dark:bg-brand-emerald/15 dark:text-brand-emerald">
                {t.browser.apiDelta}
              </span>
            </div>

            <div className="mt-4">
              <p className="font-display text-[32px] leading-tight font-bold tracking-tight text-ink tabular-nums">
                {t.browser.apiValue}
              </p>
              <p className="mt-1.5 text-[13px] text-ink-secondary">
                {t.browser.apiDesc}
              </p>
            </div>
          </div>

          {/* Card 2: Production Uptime */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-card p-6 shadow-[0_4px_16px_-4px_rgba(17,17,17,0.04)]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-medium text-ink-secondary">
                {t.browser.uptime}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EDFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB] dark:bg-brand-blue/15 dark:text-brand-blue">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#2563EB] dark:bg-brand-blue"
                />
                {t.browser.uptimeBadge}
              </span>
            </div>

            <div className="mt-4">
              <p className="font-display text-[32px] leading-tight font-bold tracking-tight text-ink tabular-nums">
                {t.browser.uptimeValue}
              </p>
              <p className="mt-1.5 text-[13px] text-ink-secondary">
                {t.browser.uptimeDesc}
              </p>
            </div>
          </div>

          {/* Card 3: DB Connection Pooling */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-card p-6 shadow-[0_4px_16px_-4px_rgba(17,17,17,0.04)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-[15px] leading-snug font-semibold text-ink">
                  {t.browser.poolTitle}
                </p>
                <p className="mt-0.5 text-[13px] text-ink-secondary">
                  {t.browser.poolSub}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={poolingEnabled}
                aria-label={t.browser.togglePool}
                onClick={() => setPoolingEnabled((v) => !v)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                  poolingEnabled ? "bg-[#2563EB]" : "bg-line-strong"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    poolingEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="mt-5 border-t border-line pt-4">
              <p
                className={`inline-flex items-center gap-2 text-xs font-medium ${
                  poolingEnabled
                    ? "text-[#15803D] dark:text-brand-emerald"
                    : "text-brand-orange"
                }`}
              >
                {poolingEnabled ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {poolingEnabled
                    ? t.browser.poolEnabledDesc
                    : t.browser.poolDisabledDesc}
                </span>
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Full-Bleed Dark Charcoal Code Pane */
        <div
          id="panel-code"
          role="tabpanel"
          aria-labelledby="tab-code"
          className="bg-[#23252C] p-6 text-[#E4E4E7] sm:p-8"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1 rounded-lg bg-white/[0.06] p-0.5">
              <button
                type="button"
                onClick={() => setCodeLang("spring")}
                aria-pressed={codeLang === "spring"}
                className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                  codeLang === "spring"
                    ? "bg-white/15 text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Spring Boot
              </button>
              <button
                type="button"
                onClick={() => setCodeLang("laravel")}
                aria-pressed={codeLang === "laravel"}
                className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                  codeLang === "laravel"
                    ? "bg-white/15 text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Laravel
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 text-xs font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              {copiedCode ? (
                <Check className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedCode ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="overflow-x-auto font-mono text-xs leading-[1.65] text-[#E4E4E7] sm:text-[13.5px]">
            <code>{activeSnippet}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
