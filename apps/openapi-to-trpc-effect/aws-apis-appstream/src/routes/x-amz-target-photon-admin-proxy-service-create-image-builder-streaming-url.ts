import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateImageBuilderStreamingURLRequestSchema,
  CreateImageBuilderStreamingURLResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURL: t.procedure
    .input(Schema.toStandardSchemaV1(CreateImageBuilderStreamingURLRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateImageBuilderStreamingURLResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
