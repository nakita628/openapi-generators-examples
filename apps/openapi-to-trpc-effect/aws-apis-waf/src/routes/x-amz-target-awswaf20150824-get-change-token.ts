import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetChangeTokenRequestSchema, GetChangeTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetChangeTokenRouter = t.router({
  postXAmzTargetAWSWAF20150824GetChangeToken: t.procedure
    .input(Schema.toStandardSchemaV1(GetChangeTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(GetChangeTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
