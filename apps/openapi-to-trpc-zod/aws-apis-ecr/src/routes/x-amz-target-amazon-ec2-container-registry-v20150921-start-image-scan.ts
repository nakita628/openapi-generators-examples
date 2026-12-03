import { initTRPC, TRPCError } from '@trpc/server'
import { StartImageScanRequestSchema, StartImageScanResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScan: t.procedure
    .input(StartImageScanRequestSchema)
    .output(StartImageScanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
