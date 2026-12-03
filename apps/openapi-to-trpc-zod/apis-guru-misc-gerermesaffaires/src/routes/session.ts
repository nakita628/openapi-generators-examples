import { initTRPC, TRPCError } from '@trpc/server'
import { SessionSchema } from '../components'

const t = initTRPC.create()

export const sessionRouter = t.router({
  getSession: t.procedure.output(SessionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
