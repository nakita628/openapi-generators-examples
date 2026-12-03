import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DecreaseReplicationFactorRequestSchema,
  DecreaseReplicationFactorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DecreaseReplicationFactorRouter = t.router({
  postXAmzTargetAmazonDAXV3DecreaseReplicationFactor: t.procedure
    .input(Schema.toStandardSchemaV1(DecreaseReplicationFactorRequestSchema))
    .output(Schema.toStandardSchemaV1(DecreaseReplicationFactorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
