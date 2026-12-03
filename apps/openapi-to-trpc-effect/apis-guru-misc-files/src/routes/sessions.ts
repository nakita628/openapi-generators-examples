import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SessionEntitySchema } from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure.output(Schema.toStandardSchemaV1(SessionEntitySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSessions: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
