import { initTRPC, TRPCError } from '@trpc/server'
import { ReadySchema } from '../components'

const t = initTRPC.create()

export const readyRouter = t.router({
  getReady: t.procedure.output(ReadySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
