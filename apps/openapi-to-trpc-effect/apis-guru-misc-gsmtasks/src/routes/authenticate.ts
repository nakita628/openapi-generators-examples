import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthTokenSchema } from '../components'

const t = initTRPC.create()

export const authenticateRouter = t.router({
  postAuthenticate: t.procedure
    .input(Schema.toStandardSchemaV1(AuthTokenSchema))
    .output(Schema.toStandardSchemaV1(AuthTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
