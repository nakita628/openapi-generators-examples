import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFeatureMetadataRequestSchema,
  DescribeFeatureMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeFeatureMetadataRouter = t.router({
  postXAmzTargetSageMakerDescribeFeatureMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFeatureMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFeatureMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
