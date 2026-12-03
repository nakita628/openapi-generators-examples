import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TablebaseJsonSchema } from '../components'

const t = initTRPC.create()

export const antichessRouter = t.router({
  getAntichess: t.procedure
    .input(v.object({ fen: v.string() }))
    .output(TablebaseJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
