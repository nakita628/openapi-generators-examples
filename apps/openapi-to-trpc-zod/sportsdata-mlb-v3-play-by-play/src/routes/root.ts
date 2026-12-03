import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlayByPlaySchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatPlayByPlayGameid: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), gameid: z.string() }))
    .output(PlayByPlaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayByPlayDeltaDateMinutes: t.procedure
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        date: z.string(),
        minutes: z.string(),
      }),
    )
    .output(z.array(PlayByPlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
