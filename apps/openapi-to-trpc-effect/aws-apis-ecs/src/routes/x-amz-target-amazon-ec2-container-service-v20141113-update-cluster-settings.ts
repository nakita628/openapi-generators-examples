import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateClusterSettingsRequestSchema,
  UpdateClusterSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterSettingsRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateClusterSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateClusterSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
