import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SessionServerCreateSchema, SessionServerSchema } from '../components'

const t = initTRPC.create()

export const sessionServerRouter = t.router({
  postSessionServer: t.procedure
    .input(Schema.toStandardSchemaV1(SessionServerSchema))
    .output(Schema.toStandardSchemaV1(SessionServerCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
