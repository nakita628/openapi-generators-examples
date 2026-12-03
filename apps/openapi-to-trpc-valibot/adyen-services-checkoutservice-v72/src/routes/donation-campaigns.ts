import { initTRPC, TRPCError } from '@trpc/server'
import { DonationCampaignsRequestSchema, DonationCampaignsResponseSchema } from '../components'

const t = initTRPC.create()

export const donationCampaignsRouter = t.router({
  postDonationCampaigns: t.procedure
    .input(DonationCampaignsRequestSchema)
    .output(DonationCampaignsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
