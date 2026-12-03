import { initTRPC, TRPCError } from '@trpc/server'
import { CreateStreamingURLRequestSchema, CreateStreamingURLResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateStreamingURLRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateStreamingURL: t.procedure
    .input(CreateStreamingURLRequestSchema)
    .output(CreateStreamingURLResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
