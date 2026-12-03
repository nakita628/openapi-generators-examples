import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetUnfilteredTableMetadataRequestSchema,
  GetUnfilteredTableMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetUnfilteredTableMetadataRouter = t.router({
  postXAmzTargetAWSGlueGetUnfilteredTableMetadata: t.procedure
    .input(GetUnfilteredTableMetadataRequestSchema)
    .output(GetUnfilteredTableMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
