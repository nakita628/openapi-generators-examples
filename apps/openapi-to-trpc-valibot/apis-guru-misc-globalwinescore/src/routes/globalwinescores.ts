import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const globalwinescoresRouter = t.router({
  getGlobalwinescores: t.procedure
    .input(
      v.object({
        wine_id: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        vintage: v.optional(v.string()),
        color: v.optional(v.picklist(['red', 'white', 'pink'])),
        is_primeurs: v.optional(v.boolean(), false),
        lwin: v.optional(v.string()),
        lwin_11: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        ordering: v.optional(v.picklist(['date', '-date', 'score', '-score']), '-date'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalwinescoresLatest: t.procedure
    .input(
      v.object({
        wine_id: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        vintage: v.optional(v.string()),
        color: v.optional(v.picklist(['red', 'white', 'pink'])),
        is_primeurs: v.optional(v.boolean(), false),
        lwin: v.optional(v.string()),
        lwin_11: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        ordering: v.optional(v.picklist(['date', '-date', 'score', '-score']), '-date'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
