import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSchema, ResponseSchema, UspsCampaignIdSchema } from '../components'

const t = initTRPC.create()

export const informedDeliveryCampaignsRouter = t.router({
  getInformedDeliveryCampaigns: t.procedure
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(ResponseSchema),
              v.description('list of Informed Delivery campaigns'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInformedDeliveryCampaigns: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInformedDeliveryCampaignsUspsCampaignId: t.procedure
    .input(v.object({ usps_campaign_id: UspsCampaignIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInformedDeliveryCampaignsUspsCampaignId: t.procedure
    .input(v.object({ usps_campaign_id: UspsCampaignIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
