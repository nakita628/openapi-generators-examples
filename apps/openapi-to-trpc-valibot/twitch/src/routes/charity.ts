import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetCharityCampaignDonationsResponseSchema,
  GetCharityCampaignResponseSchema,
} from '../components'

const t = initTRPC.create()

export const charityRouter = t.router({
  getCharityCampaigns: t.procedure
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetCharityCampaignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharityDonations: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetCharityCampaignDonationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
