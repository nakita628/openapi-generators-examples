import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateReferralDataResponseSchema,
  ReferralDataResponseSchema,
  ReferralDataSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2CustomerPartnerReferrals: t.procedure
    .input(ReferralDataSchema)
    .output(CreateReferralDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerPartnerReferralsPartnerReferralId: t.procedure
    .input(z.object({ partner_referral_id: z.string() }))
    .output(ReferralDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
