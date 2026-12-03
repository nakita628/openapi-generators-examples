import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFeatureMetadataRequestSchema,
  DescribeFeatureMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeFeatureMetadataRouter = t.router({
  postXAmzTargetSageMakerDescribeFeatureMetadata: t.procedure
    .input(DescribeFeatureMetadataRequestSchema)
    .output(DescribeFeatureMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
