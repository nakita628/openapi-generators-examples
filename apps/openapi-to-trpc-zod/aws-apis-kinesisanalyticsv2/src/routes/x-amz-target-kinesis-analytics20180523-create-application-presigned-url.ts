import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateApplicationPresignedUrlRequestSchema,
  CreateApplicationPresignedUrlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrlRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrl: t.procedure
    .input(CreateApplicationPresignedUrlRequestSchema)
    .output(CreateApplicationPresignedUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
