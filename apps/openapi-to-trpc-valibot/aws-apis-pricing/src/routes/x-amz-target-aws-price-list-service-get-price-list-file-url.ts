import { initTRPC, TRPCError } from '@trpc/server'
import { GetPriceListFileUrlRequestSchema, GetPriceListFileUrlResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPriceListServiceGetPriceListFileUrlRouter = t.router({
  postXAmzTargetAWSPriceListServiceGetPriceListFileUrl: t.procedure
    .input(GetPriceListFileUrlRequestSchema)
    .output(GetPriceListFileUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
