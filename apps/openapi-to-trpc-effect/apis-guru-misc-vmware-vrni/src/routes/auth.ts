import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TokenSchema, UserCredentialSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthToken: t.procedure
    .input(Schema.toStandardSchemaV1(UserCredentialSchema))
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
