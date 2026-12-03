import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BoardSchema, PinSchema, SummaryPinSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchBoards: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        query: v.optional(v.string()),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(BoardSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPartnerPins: t.procedure
    .input(
      v.object({
        term: v.string(),
        country_code: v.string(),
        bookmark: v.optional(v.string()),
        locale: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 10),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(SummaryPinSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPins: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        query: v.string(),
        bookmark: v.optional(v.string()),
      }),
    )
    .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PinSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
