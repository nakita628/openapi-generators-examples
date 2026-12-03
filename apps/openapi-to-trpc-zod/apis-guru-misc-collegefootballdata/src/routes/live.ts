import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LivePlayByPlaySchema } from '../components'

const t = initTRPC.create()

export const liveRouter = t.router({
  getLivePlays: t.procedure
    .input(z.object({ id: z.int() }))
    .output(LivePlayByPlaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
