import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeCampaignRequestSchema, DescribeCampaignResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeCampaignRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeCampaign: t.procedure
    .input(DescribeCampaignRequestSchema)
    .output(DescribeCampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
