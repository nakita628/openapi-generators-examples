import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateStreamingURLRequestSchema, CreateStreamingURLResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateStreamingURLRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateStreamingURL: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStreamingURLRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateStreamingURLResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
