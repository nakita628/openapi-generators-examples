import { initTRPC, TRPCError } from '@trpc/server'
import { SessionEntitySchema } from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure.output(SessionEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSessions: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
