import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetTelemetryMetadataRequestSchema,
  GetTelemetryMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceGetTelemetryMetadataRouter = t.router({
  postXAmzTargetInspectorServiceGetTelemetryMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(GetTelemetryMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTelemetryMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
