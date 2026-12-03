import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartImageScanRequestSchema, StartImageScanResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScan: t.procedure
    .input(Schema.toStandardSchemaV1(StartImageScanRequestSchema))
    .output(Schema.toStandardSchemaV1(StartImageScanResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
