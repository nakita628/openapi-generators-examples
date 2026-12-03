import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSchema, ResponseSchema, UspsCampaignIdSchema } from '../components'

const t = initTRPC.create()

export const informedDeliveryCampaignsRouter = t.router({
  getInformedDeliveryCampaigns: t.procedure
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z
            .array(ResponseSchema)
            .meta({ description: 'list of Informed Delivery campaigns' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInformedDeliveryCampaigns: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInformedDeliveryCampaignsUspsCampaignId: t.procedure
    .input(z.object({ usps_campaign_id: UspsCampaignIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInformedDeliveryCampaignsUspsCampaignId: t.procedure
    .input(z.object({ usps_campaign_id: UspsCampaignIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
