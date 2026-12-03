import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateInstanceMetadataOptionsRequestSchema,
  UpdateInstanceMetadataOptionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateInstanceMetadataOptionsRouter = t.router({
  postXAmzTargetLightsail20161128UpdateInstanceMetadataOptions: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateInstanceMetadataOptionsRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateInstanceMetadataOptionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
