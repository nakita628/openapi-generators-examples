import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TablebaseJsonSchema } from '../components'

const t = initTRPC.create()

export const antichessRouter = t.router({
  getAntichess: t.procedure
    .input(z.object({ fen: z.string() }))
    .output(TablebaseJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
