import { initTRPC, TRPCError } from '@trpc/server'
import { ReadyResponseSchema } from '../components'

const t = initTRPC.create()

export const readyRouter = t.router({
  getReady: t.procedure.output(ReadyResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
