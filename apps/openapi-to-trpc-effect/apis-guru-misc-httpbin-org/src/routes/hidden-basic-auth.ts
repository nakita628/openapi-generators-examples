import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const hiddenBasicAuthRouter = t.router({
  getHiddenBasicAuthUserPasswd: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, passwd: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
