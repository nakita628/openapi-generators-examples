import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetContainerAPIMetadataRequestSchema,
  GetContainerAPIMetadataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerAPIMetadataRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerAPIMetadata: t.procedure
    .input(GetContainerAPIMetadataRequestSchema)
    .output(GetContainerAPIMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
