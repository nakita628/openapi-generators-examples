import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BoardSchema, PinSchema, SummaryPinSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchBoards: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        query: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(BoardSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPartnerPins: t.procedure
    .input(
      z.object({
        term: z.string(),
        country_code: z.string(),
        bookmark: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        limit: z.int().min(1).max(50).default(10).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(SummaryPinSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPins: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        query: z.string(),
        bookmark: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PinSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
