import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthGetRequestSchema, AuthGetResponseSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthGet: t.procedure
    .input(Schema.toStandardSchemaV1(AuthGetRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
