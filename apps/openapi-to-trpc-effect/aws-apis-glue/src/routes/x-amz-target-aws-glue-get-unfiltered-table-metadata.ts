import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetUnfilteredTableMetadataRequestSchema,
  GetUnfilteredTableMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetUnfilteredTableMetadataRouter = t.router({
  postXAmzTargetAWSGlueGetUnfilteredTableMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(GetUnfilteredTableMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetUnfilteredTableMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
