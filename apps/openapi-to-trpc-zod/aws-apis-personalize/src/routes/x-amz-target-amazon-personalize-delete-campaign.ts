import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCampaignRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteCampaignRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteCampaign: t.procedure
    .input(DeleteCampaignRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
