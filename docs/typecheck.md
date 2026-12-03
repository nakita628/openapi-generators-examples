# Typecheck

One `tsc -p` per app × document (`bun scripts/typecheck.ts`), over the generated `src/` with the app's
tsconfig. There is no CI: `scripts/generate.ts` and `scripts/typecheck.ts` record each result in
[results.json](./results.json), and `bun scripts/results.ts write` writes this file from it.

561 outputs of 23 documents: 451 with no errors, 110 with errors, 0 not checked; 14 attempts failed.

Generators (outputs): asphodelos@0.3.1 (3), asphodelos@0.5.1 (3), asphodelos@0.5.6 (3), asphodelos@0.8.2 (14), openapi-to-trpc@0.4.1 (92), takibi-hono@0.11.2 (308), wakusei@0.1.2 (138).

## Errors

| Document | App | Errors | Where | Codes | Cause |
| --- | --- | --- | --- | --- | --- |
| [discord](../openapi/discord.json) | hono-define-handler-effect | 8 | `src/routes.ts` | TS2304 ×6, TS7006 ×2 | nakita628/takibi-hono#96 |
| [discord](../openapi/discord.json) | hono-effect | 8 | `src/components/index.ts` | TS2304 ×6, TS7006 ×2 | nakita628/takibi-hono#96 |
| [discord](../openapi/discord.json) | hono-openapi-effect | 8 | `src/components/index.ts` | TS2304 ×6, TS7006 ×2 | nakita628/takibi-hono#96 |
| [figma](../openapi/figma.yaml) | hono-arktype | 20 | `src/components/index.ts` | TS2589 ×20 | nakita628/truth#207 |
| [figma](../openapi/figma.yaml) | hono-define-handler-arktype | 20 | `src/routes.ts` | TS2589 ×20 | nakita628/truth#207 |
| [figma](../openapi/figma.yaml) | hono-define-handler-effect | 596 | `src/routes.ts` | TS2304 ×444, TS7006 ×148, TS2345 ×3, TS2322 ×1 | nakita628/takibi-hono#96 |
| [figma](../openapi/figma.yaml) | hono-define-handler-valibot | 6 | `src/routes.ts` | TS2322 ×6 | nakita628/truth#206 |
| [figma](../openapi/figma.yaml) | hono-effect | 586 | `src/components/index.ts`, `src/handlers/*` | TS2304 ×438, TS7006 ×146, TS2322 ×1, TS2345 ×1 | nakita628/takibi-hono#96 |
| [figma](../openapi/figma.yaml) | hono-openapi-arktype | 20 | `src/components/index.ts` | TS2589 ×20 | nakita628/truth#207 |
| [figma](../openapi/figma.yaml) | hono-openapi-effect | 592 | `src/components/index.ts`, `src/handlers/*` | TS2304 ×441, TS7006 ×147, TS2345 ×3, TS2322 ×1 | nakita628/takibi-hono#96 |
| [figma](../openapi/figma.yaml) | hono-openapi-valibot | 6 | `src/components/index.ts` | TS2322 ×6 | nakita628/truth#206 |
| [figma](../openapi/figma.yaml) | hono-valibot | 6 | `src/components/index.ts` | TS2322 ×6 | nakita628/truth#206 |
| [figma](../openapi/figma.yaml) | openapi-to-trpc-arktype | 21 | `src/components/index.ts`, `src/routes/*` | TS2589 ×21 | nakita628/truth#207 |
| [figma](../openapi/figma.yaml) | openapi-to-trpc-valibot | 6 | `src/components/index.ts` | TS2322 ×6 | nakita628/truth#206 |
| [figma](../openapi/figma.yaml) | wakusei-contract-arktype | 21 | `src/components/index.ts`, `src/contract.ts` | TS2589 ×21 | nakita628/truth#207 |
| [figma](../openapi/figma.yaml) | wakusei-contract-valibot | 6 | `src/components/index.ts` | TS2322 ×6 | nakita628/truth#206 |
| [figma](../openapi/figma.yaml) | wakusei-server-arktype | 21 | `src/components/index.ts`, `src/handlers/*` | TS2589 ×21 | nakita628/truth#207 |
| [figma](../openapi/figma.yaml) | wakusei-server-valibot | 6 | `src/components/index.ts` | TS2322 ×6 | nakita628/truth#206 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-arktype | 5 | `src/handlers/*` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-define-handler-arktype | 5 | `src/routes.ts` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-define-handler-effect | 5 | `src/routes.ts` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-define-handler-valibot | 5 | `src/routes.ts` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-define-handler-zod | 5 | `src/routes.ts` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-effect | 5 | `src/handlers/*` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-openapi-arktype | 5 | `src/handlers/*` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-openapi-effect | 5 | `src/handlers/*` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-openapi-typebox | 5 | `src/handlers/*` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-openapi-valibot | 5 | `src/handlers/*` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-openapi-zod | 5 | `src/handlers/*` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-typebox | 5 | `src/handlers/*` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-valibot | 5 | `src/handlers/*` | TS2304 ×5 | nakita628/truth#203 |
| [freee-accounting](../openapi/freee-accounting.json) | hono-zod | 5 | `src/handlers/*` | TS2304 ×5 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | hono-arktype | 1 | `src/handlers/*` | TS2304 ×1 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | hono-define-handler-arktype | 4 | `src/routes.ts` | TS2304 ×4 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | hono-define-handler-effect | 49 | `src/routes.ts` | TS2304 ×34, TS7006 ×10, TS2345 ×5 | nakita628/truth#203; nakita628/takibi-hono#96 |
| [freee-hr](../openapi/freee-hr.json) | hono-define-handler-valibot | 4 | `src/routes.ts` | TS2304 ×4 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | hono-define-handler-zod | 4 | `src/routes.ts` | TS2304 ×4 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | hono-effect | 42 | `src/components/index.ts`, `src/handlers/*` | TS2304 ×31, TS7006 ×10, TS2345 ×1 | nakita628/truth#203; nakita628/takibi-hono#96 |
| [freee-hr](../openapi/freee-hr.json) | hono-openapi-arktype | 1 | `src/handlers/*` | TS2304 ×1 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | hono-openapi-effect | 46 | `src/components/index.ts`, `src/handlers/*` | TS2304 ×31, TS7006 ×10, TS2345 ×5 | nakita628/truth#203; nakita628/takibi-hono#96 |
| [freee-hr](../openapi/freee-hr.json) | hono-openapi-typebox | 1 | `src/handlers/*` | TS2304 ×1 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | hono-openapi-valibot | 1 | `src/handlers/*` | TS2304 ×1 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | hono-openapi-zod | 1 | `src/handlers/*` | TS2304 ×1 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | hono-typebox | 1 | `src/handlers/*` | TS2304 ×1 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | hono-valibot | 1 | `src/handlers/*` | TS2304 ×1 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | hono-zod | 1 | `src/handlers/*` | TS2304 ×1 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | openapi-to-trpc-arktype | 4 | `src/routes/*` | TS2304 ×4 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | openapi-to-trpc-effect | 5 | `src/routes/*` | TS2304 ×4, TS2345 ×1 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | openapi-to-trpc-valibot | 4 | `src/routes/*` | TS2304 ×4 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | openapi-to-trpc-zod | 4 | `src/routes/*` | TS2304 ×4 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | wakusei-contract-arktype | 3 | `src/contract.ts` | TS2304 ×3 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | wakusei-contract-valibot | 3 | `src/contract.ts` | TS2304 ×3 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | wakusei-contract-zod | 3 | `src/contract.ts` | TS2304 ×3 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | wakusei-server-arktype | 3 | `src/handlers/*` | TS2304 ×3 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | wakusei-server-valibot | 3 | `src/handlers/*` | TS2304 ×3 | nakita628/truth#203 |
| [freee-hr](../openapi/freee-hr.json) | wakusei-server-zod | 3 | `src/handlers/*` | TS2304 ×3 | nakita628/truth#203 |
| [freee-sm](../openapi/freee-sm.yaml) | hono-define-handler-effect | 544 | `src/routes.ts` | TS2304 ×405, TS7006 ×135, TS2345 ×4 | nakita628/takibi-hono#96 |
| [freee-sm](../openapi/freee-sm.yaml) | hono-effect | 536 | `src/components/index.ts`, `src/handlers/*` | TS2304 ×402, TS7006 ×134 | nakita628/takibi-hono#96 |
| [freee-sm](../openapi/freee-sm.yaml) | hono-openapi-effect | 540 | `src/components/index.ts`, `src/handlers/*` | TS2304 ×402, TS7006 ×134, TS2345 ×4 | nakita628/takibi-hono#96 |
| [gitlab](../openapi/gitlab.yaml) | elysia-typebox | 556 | `src/hooks/*` | TS2339 ×256, TS2323 ×138, TS2393 ×138, TS2769 ×24 | nakita628/asphodelos#94, nakita628/asphodelos#96 |
| [gitlab](../openapi/gitlab.yaml) | openapi-to-trpc-arktype | 5 | `src/routes/*`, `src/components/index.ts` | TS1117 ×3, TS2488 ×2 | nakita628/openapi-to-trpc#65; nakita628/truth#200 |
| [gitlab](../openapi/gitlab.yaml) | openapi-to-trpc-effect | 3 | `src/routes/*` | TS1117 ×3 | nakita628/openapi-to-trpc#65 |
| [gitlab](../openapi/gitlab.yaml) | openapi-to-trpc-valibot | 3 | `src/routes/*` | TS1117 ×3 | nakita628/openapi-to-trpc#65 |
| [gitlab](../openapi/gitlab.yaml) | openapi-to-trpc-zod | 3 | `src/routes/*` | TS1117 ×3 | nakita628/openapi-to-trpc#65 |
| [gitlab](../openapi/gitlab.yaml) | wakusei-contract-arktype | 11 | `src/handlers/*`, `src/contract.ts`, `src/components/index.ts` | TS2451 ×6, TS1117 ×3, TS2488 ×2 | nakita628/wakusei#39; nakita628/truth#200 |
| [gitlab](../openapi/gitlab.yaml) | wakusei-contract-valibot | 9 | `src/handlers/*`, `src/contract.ts` | TS2451 ×6, TS1117 ×3 | nakita628/wakusei#39 |
| [gitlab](../openapi/gitlab.yaml) | wakusei-contract-zod | 9 | `src/handlers/*`, `src/contract.ts` | TS2451 ×6, TS1117 ×3 | nakita628/wakusei#39 |
| [gitlab](../openapi/gitlab.yaml) | wakusei-server-arktype | 8 | `src/handlers/*`, `src/components/index.ts` | TS2451 ×6, TS2488 ×2 | nakita628/wakusei#39; nakita628/truth#200 |
| [gitlab](../openapi/gitlab.yaml) | wakusei-server-valibot | 6 | `src/handlers/*` | TS2451 ×6 | nakita628/wakusei#39 |
| [gitlab](../openapi/gitlab.yaml) | wakusei-server-zod | 6 | `src/handlers/*` | TS2451 ×6 | nakita628/wakusei#39 |
| [line-messaging-api](../openapi/line-messaging-api.yaml) | hono-define-handler-effect | 264 | `src/routes.ts` | TS2304 ×198, TS7006 ×66 | nakita628/takibi-hono#96 |
| [line-messaging-api](../openapi/line-messaging-api.yaml) | hono-effect | 264 | `src/components/index.ts` | TS2304 ×198, TS7006 ×66 | nakita628/takibi-hono#96 |
| [line-messaging-api](../openapi/line-messaging-api.yaml) | hono-openapi-effect | 264 | `src/components/index.ts` | TS2304 ×198, TS7006 ×66 | nakita628/takibi-hono#96 |
| [line-webhook](../openapi/line-webhook.yaml) | hono-define-handler-effect | 148 | `src/routes.ts` | TS2304 ×111, TS7006 ×37 | nakita628/takibi-hono#96 |
| [line-webhook](../openapi/line-webhook.yaml) | hono-effect | 148 | `src/components/index.ts` | TS2304 ×111, TS7006 ×37 | nakita628/takibi-hono#96 |
| [line-webhook](../openapi/line-webhook.yaml) | hono-openapi-effect | 148 | `src/components/index.ts` | TS2304 ×111, TS7006 ×37 | nakita628/takibi-hono#96 |
| [openai](../openapi/openai.yaml) | hono-define-handler-effect | 5164 | `src/routes.ts` | TS2304 ×3786, TS7006 ×1262, TS2345 ×114, TS2322 ×2 | nakita628/takibi-hono#96 |
| [openai](../openapi/openai.yaml) | hono-effect | 5082 | `src/components/index.ts`, `src/handlers/*` | TS2304 ×3786, TS7006 ×1262, TS2345 ×32, TS2322 ×2 | nakita628/takibi-hono#96 |
| [openai](../openapi/openai.yaml) | hono-openapi-effect | 5171 | `src/components/index.ts`, `src/handlers/*` | TS2304 ×3786, TS7006 ×1262, TS2345 ×121, TS2322 ×2 | nakita628/takibi-hono#96 |
| [paypal-billing-subscriptions-v1](../openapi/paypal-billing-subscriptions-v1.json) | hono-define-handler-effect | 16 | `src/routes.ts` | TS2304 ×12, TS7006 ×4 | nakita628/takibi-hono#96 |
| [paypal-billing-subscriptions-v1](../openapi/paypal-billing-subscriptions-v1.json) | hono-effect | 16 | `src/components/index.ts` | TS2304 ×12, TS7006 ×4 | nakita628/takibi-hono#96 |
| [paypal-billing-subscriptions-v1](../openapi/paypal-billing-subscriptions-v1.json) | hono-openapi-effect | 292 | `src/handlers/*`, `src/components/index.ts` | TS2304 ×219, TS7006 ×73 | nakita628/takibi-hono#96 |
| [spotify](../openapi/spotify.yaml) | hono-define-handler-effect | 164 | `src/routes.ts` | TS2304 ×120, TS7006 ×40, TS2345 ×4 | nakita628/takibi-hono#96 |
| [spotify](../openapi/spotify.yaml) | hono-effect | 156 | `src/components/index.ts` | TS2304 ×117, TS7006 ×39 | nakita628/takibi-hono#96 |
| [spotify](../openapi/spotify.yaml) | hono-openapi-effect | 160 | `src/components/index.ts` | TS2304 ×117, TS7006 ×39, TS2345 ×4 | nakita628/takibi-hono#96 |
| [stripe](../openapi/stripe.json) | elysia-typebox | 192 | `src/hooks/*` | TS2339 ×192 | nakita628/asphodelos#94, nakita628/asphodelos#95 |
| [stripe](../openapi/stripe.json) | hono-arktype | 23572 | `src/components/index.ts` | TS2345 ×23572 | nakita628/truth#201 |
| [stripe](../openapi/stripe.json) | hono-define-handler-arktype | 23572 | `src/routes.ts` | TS2345 ×23572 | nakita628/truth#201 |
| [stripe](../openapi/stripe.json) | hono-define-handler-effect | 86 | `src/routes.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | hono-define-handler-valibot | 86 | `src/routes.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | hono-define-handler-zod | 86 | `src/routes.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | hono-effect | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | hono-openapi-arktype | 23572 | `src/components/index.ts` | TS2345 ×23572 | nakita628/truth#201 |
| [stripe](../openapi/stripe.json) | hono-openapi-effect | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | hono-openapi-valibot | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | hono-openapi-zod | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | hono-valibot | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | hono-zod | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | openapi-to-trpc-arktype | 23572 | `src/components/index.ts` | TS2345 ×23572 | nakita628/truth#201 |
| [stripe](../openapi/stripe.json) | openapi-to-trpc-effect | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | openapi-to-trpc-valibot | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | openapi-to-trpc-zod | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | wakusei-contract-arktype | 23572 | `src/components/index.ts` | TS2345 ×23572 | nakita628/truth#201 |
| [stripe](../openapi/stripe.json) | wakusei-contract-valibot | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | wakusei-contract-zod | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | wakusei-server-arktype | 23572 | `src/components/index.ts` | TS2345 ×23572 | nakita628/truth#201 |
| [stripe](../openapi/stripe.json) | wakusei-server-valibot | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth#204 |
| [stripe](../openapi/stripe.json) | wakusei-server-zod | 86 | `src/components/index.ts` | TS2322 ×86 | nakita628/truth (not filed yet): the helper type of a recursive declaration drops `\| null` for a nullable enum, anyOf, oneOf or allOf |
| [train-travel](../openapi/train-travel.json) | hono-define-handler-effect | 36 | `src/routes.ts` | TS2304 ×27, TS7006 ×9 | nakita628/takibi-hono#96 |
| [train-travel](../openapi/train-travel.json) | hono-openapi-effect | 76 | `src/handlers/*` | TS2304 ×57, TS7006 ×19 | nakita628/takibi-hono#96 |

## Not generated

The last attempt failed; an older output, if there is one, is kept.

| Document | App | Generator | Error | Cause |
| --- | --- | --- | --- | --- |
| [gitlab](../openapi/gitlab.yaml) | hono-arktype | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-define-handler-arktype | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-define-handler-effect | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-define-handler-valibot | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-define-handler-zod | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-effect | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-openapi-arktype | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-openapi-effect | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-openapi-typebox | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-openapi-valibot | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-openapi-zod | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-typebox | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-valibot | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |
| [gitlab](../openapi/gitlab.yaml) | hono-zod | takibi-hono@0.11.2 | ERROR | nakita628/takibi-hono#102 |

## No errors

- [discord](../openapi/discord.json): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-valibot, hono-define-handler-zod, hono-openapi-arktype, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [figma](../openapi/figma.yaml): elysia-typebox, hono-define-handler-zod, hono-openapi-typebox, hono-openapi-zod, hono-typebox, hono-zod, openapi-to-trpc-effect, openapi-to-trpc-zod, wakusei-contract-zod, wakusei-server-zod
- [freee-accounting](../openapi/freee-accounting.json): elysia-typebox, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [freee-hr](../openapi/freee-hr.json): elysia-typebox
- [freee-iv](../openapi/freee-iv.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-effect, hono-define-handler-valibot, hono-define-handler-zod, hono-effect, hono-openapi-arktype, hono-openapi-effect, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [freee-sm](../openapi/freee-sm.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-valibot, hono-define-handler-zod, hono-openapi-arktype, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [line-channel-access-token](../openapi/line-channel-access-token.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-effect, hono-define-handler-valibot, hono-define-handler-zod, hono-effect, hono-openapi-arktype, hono-openapi-effect, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [line-insight](../openapi/line-insight.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-effect, hono-define-handler-valibot, hono-define-handler-zod, hono-effect, hono-openapi-arktype, hono-openapi-effect, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [line-liff](../openapi/line-liff.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-effect, hono-define-handler-valibot, hono-define-handler-zod, hono-effect, hono-openapi-arktype, hono-openapi-effect, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [line-manage-audience](../openapi/line-manage-audience.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-effect, hono-define-handler-valibot, hono-define-handler-zod, hono-effect, hono-openapi-arktype, hono-openapi-effect, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [line-messaging-api](../openapi/line-messaging-api.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-valibot, hono-define-handler-zod, hono-openapi-arktype, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [line-module](../openapi/line-module.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-effect, hono-define-handler-valibot, hono-define-handler-zod, hono-effect, hono-openapi-arktype, hono-openapi-effect, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [line-module-attach](../openapi/line-module-attach.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-effect, hono-define-handler-valibot, hono-define-handler-zod, hono-effect, hono-openapi-arktype, hono-openapi-effect, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [line-shop](../openapi/line-shop.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-effect, hono-define-handler-valibot, hono-define-handler-zod, hono-effect, hono-openapi-arktype, hono-openapi-effect, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [line-webhook](../openapi/line-webhook.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-valibot, hono-define-handler-zod, hono-openapi-arktype, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [openai](../openapi/openai.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-valibot, hono-define-handler-zod, hono-openapi-arktype, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [paypal-billing-subscriptions-v1](../openapi/paypal-billing-subscriptions-v1.json): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-valibot, hono-define-handler-zod, hono-openapi-arktype, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [petstore](../openapi/petstore.json): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-effect, hono-define-handler-valibot, hono-define-handler-zod, hono-effect, hono-openapi-arktype, hono-openapi-effect, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [spotify](../openapi/spotify.yaml): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-valibot, hono-define-handler-zod, hono-openapi-arktype, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [stripe](../openapi/stripe.json): hono-openapi-typebox, hono-typebox
- [train-travel](../openapi/train-travel.json): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-valibot, hono-define-handler-zod, hono-effect, hono-openapi-arktype, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
- [twilio](../openapi/twilio.json): elysia-typebox, hono-arktype, hono-define-handler-arktype, hono-define-handler-effect, hono-define-handler-valibot, hono-define-handler-zod, hono-effect, hono-openapi-arktype, hono-openapi-effect, hono-openapi-typebox, hono-openapi-valibot, hono-openapi-zod, hono-typebox, hono-valibot, hono-zod, openapi-to-trpc-arktype, openapi-to-trpc-effect, openapi-to-trpc-valibot, openapi-to-trpc-zod, wakusei-contract-arktype, wakusei-contract-valibot, wakusei-contract-zod, wakusei-server-arktype, wakusei-server-valibot, wakusei-server-zod
