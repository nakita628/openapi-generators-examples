import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const basicAuthRouter = t.router({
  getBasicAuthUserPasswd: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, passwd: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
