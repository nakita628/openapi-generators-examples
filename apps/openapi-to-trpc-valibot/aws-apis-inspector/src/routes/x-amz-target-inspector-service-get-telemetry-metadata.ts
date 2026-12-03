import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetTelemetryMetadataRequestSchema,
  GetTelemetryMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceGetTelemetryMetadataRouter = t.router({
  postXAmzTargetInspectorServiceGetTelemetryMetadata: t.procedure
    .input(GetTelemetryMetadataRequestSchema)
    .output(GetTelemetryMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
