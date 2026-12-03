import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeCampaignRequestSchema, DescribeCampaignResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeCampaignRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeCampaign: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCampaignRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
