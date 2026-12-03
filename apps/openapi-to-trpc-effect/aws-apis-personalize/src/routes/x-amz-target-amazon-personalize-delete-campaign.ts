import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCampaignRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteCampaignRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteCampaign: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCampaignRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
