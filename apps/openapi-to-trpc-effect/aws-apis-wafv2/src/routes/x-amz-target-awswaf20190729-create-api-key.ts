import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAPIKeyRequestSchema, CreateAPIKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729CreateAPIKeyRouter = t.router({
  postXAmzTargetAWSWAF20190729CreateAPIKey: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAPIKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAPIKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
