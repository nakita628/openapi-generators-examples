import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateReferralDataResponseSchema,
  ReferralDataResponseSchema,
  ReferralDataSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2CustomerPartnerReferrals: t.procedure
    .input(Schema.toStandardSchemaV1(ReferralDataSchema))
    .output(Schema.toStandardSchemaV1(CreateReferralDataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerPartnerReferralsPartnerReferralId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ partner_referral_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReferralDataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
