import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const selectedRouter = t.router({
  getSelected: t.procedure
    .input(
      v.object({
        selector: v.optional(v.string()),
        url: v.string(),
        headers: v.optional(v.record(v.string(), v.string())),
        timeout: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30000)),
          10000,
        ),
        js: v.optional(v.boolean(), true),
        js_timeout: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20000)),
          2000,
        ),
        proxy: v.optional(v.picklist(['datacenter', 'residential']), 'datacenter'),
        country: v.optional(
          v.picklist(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']),
          'us',
        ),
        device: v.optional(v.picklist(['desktop', 'mobile', 'tablet']), 'desktop'),
        error_on_404: v.optional(v.boolean(), false),
        error_on_redirect: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
