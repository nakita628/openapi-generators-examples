import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IncreaseReplicationFactorRequestSchema,
  IncreaseReplicationFactorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3IncreaseReplicationFactorRouter = t.router({
  postXAmzTargetAmazonDAXV3IncreaseReplicationFactor: t.procedure
    .input(Schema.toStandardSchemaV1(IncreaseReplicationFactorRequestSchema))
    .output(Schema.toStandardSchemaV1(IncreaseReplicationFactorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
