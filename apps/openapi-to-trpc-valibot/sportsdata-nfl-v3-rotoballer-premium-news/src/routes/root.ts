import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NewsSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatRotoBallerPremiumNews: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(NewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerPremiumNewsByDateDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
    .output(v.array(NewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerPremiumNewsByPlayerIDPlayerid: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
    )
    .output(v.array(NewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerPremiumNewsByTeamTeam: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), team: v.string() }))
    .output(v.array(NewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
