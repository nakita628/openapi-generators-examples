import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PlayByPlaySchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatPlayByPlayGameid: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), gameid: v.string() }))
    .output(PlayByPlaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayByPlayDeltaDateMinutes: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        date: v.string(),
        minutes: v.string(),
      }),
    )
    .output(v.array(PlayByPlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
