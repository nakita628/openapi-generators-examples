import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthenticationOptionsSchema } from '../components'

const t = initTRPC.create()

export const authenticationOptionsRouter = t.router({
  getAuthenticationOptions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AuthenticationOptionsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticationOptions: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticationOptionsSchema))
    .output(Schema.toStandardSchemaV1(AuthenticationOptionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
