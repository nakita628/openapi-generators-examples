import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetContainerAPIMetadataRequestSchema,
  GetContainerAPIMetadataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerAPIMetadataRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerAPIMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(GetContainerAPIMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetContainerAPIMetadataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
