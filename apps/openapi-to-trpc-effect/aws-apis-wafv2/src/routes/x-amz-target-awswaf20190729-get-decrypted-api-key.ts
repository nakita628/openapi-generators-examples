import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDecryptedAPIKeyRequestSchema, GetDecryptedAPIKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetDecryptedAPIKeyRouter = t.router({
  postXAmzTargetAWSWAF20190729GetDecryptedAPIKey: t.procedure
    .input(Schema.toStandardSchemaV1(GetDecryptedAPIKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDecryptedAPIKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
