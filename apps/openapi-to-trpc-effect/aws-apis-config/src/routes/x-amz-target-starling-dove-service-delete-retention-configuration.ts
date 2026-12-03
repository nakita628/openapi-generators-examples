import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRetentionConfigurationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteRetentionConfigurationRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteRetentionConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRetentionConfigurationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
