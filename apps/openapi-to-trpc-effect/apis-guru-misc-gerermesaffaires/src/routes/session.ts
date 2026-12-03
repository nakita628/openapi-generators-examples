import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SessionSchema } from '../components'

const t = initTRPC.create()

export const sessionRouter = t.router({
  getSession: t.procedure.output(Schema.toStandardSchemaV1(SessionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
