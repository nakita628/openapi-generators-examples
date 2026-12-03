import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthenticationTokenSchema, StsAuthRequestSchema } from '../components'

const t = initTRPC.create()

export const stsRouter = t.router({
  postStsLogin: t.procedure
    .input(Schema.toStandardSchemaV1(StsAuthRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthenticationTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
