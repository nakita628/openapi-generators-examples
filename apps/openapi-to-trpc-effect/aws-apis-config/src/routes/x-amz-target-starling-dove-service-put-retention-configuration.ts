import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutRetentionConfigurationRequestSchema,
  PutRetentionConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutRetentionConfigurationRouter = t.router({
  postXAmzTargetStarlingDoveServicePutRetentionConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(PutRetentionConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(PutRetentionConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
