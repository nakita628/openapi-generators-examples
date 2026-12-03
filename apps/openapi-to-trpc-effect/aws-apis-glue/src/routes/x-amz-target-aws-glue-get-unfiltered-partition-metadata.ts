import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetUnfilteredPartitionMetadataRequestSchema,
  GetUnfilteredPartitionMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetUnfilteredPartitionMetadataRouter = t.router({
  postXAmzTargetAWSGlueGetUnfilteredPartitionMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(GetUnfilteredPartitionMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetUnfilteredPartitionMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
