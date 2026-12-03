import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetCharityCampaignDonationsResponseSchema,
  GetCharityCampaignResponseSchema,
} from '../components'

const t = initTRPC.create()

export const charityRouter = t.router({
  getCharityCampaigns: t.procedure
    .input(z.object({ broadcaster_id: z.string() }))
    .output(GetCharityCampaignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharityDonations: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetCharityCampaignDonationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
