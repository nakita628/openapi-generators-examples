import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthSchema } from '../components'

const t = initTRPC.create()

export const authInfoRouter = t.router({
  postAuthInfo: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(AuthSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
