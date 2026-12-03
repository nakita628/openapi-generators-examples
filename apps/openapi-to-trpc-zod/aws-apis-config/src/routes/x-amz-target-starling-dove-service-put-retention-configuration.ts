import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutRetentionConfigurationRequestSchema,
  PutRetentionConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutRetentionConfigurationRouter = t.router({
  postXAmzTargetStarlingDoveServicePutRetentionConfiguration: t.procedure
    .input(PutRetentionConfigurationRequestSchema)
    .output(PutRetentionConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
