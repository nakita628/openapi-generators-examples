import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateImageBuilderStreamingURLRequestSchema,
  CreateImageBuilderStreamingURLResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURL: t.procedure
    .input(CreateImageBuilderStreamingURLRequestSchema)
    .output(CreateImageBuilderStreamingURLResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
