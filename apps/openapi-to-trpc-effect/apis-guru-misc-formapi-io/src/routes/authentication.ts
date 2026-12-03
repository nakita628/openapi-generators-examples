import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const authenticationRouter = t.router({
  getAuthentication: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.Literal('success') })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
