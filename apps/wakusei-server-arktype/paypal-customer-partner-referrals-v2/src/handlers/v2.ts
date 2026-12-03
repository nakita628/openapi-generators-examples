import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateReferralDataResponseSchema,
  ReferralDataResponseSchema,
  ReferralDataSchema,
} from '../components'

export const postV2CustomerPartnerReferrals = os
  .route({
    method: 'POST',
    path: '/v2/customer/partner-referrals',
    tags: ['partner-referrals'],
    summary: 'Create partner referral',
    description:
      "Creates a partner referral that is shared by the partner or API caller. The partner referral is used to onboard the seller, and contains the seller's personal, business, financial and operations.",
    successStatus: 201,
    successDescription:
      'A successful request returns the HTTP `201 Created` status code and a JSON response body that contains a [HATEOAS link](/docs/api/overview/#hateoas-links) to show the referral data and an `action_url` to which you redirect the customer in a browser to complete the signup process. The `partner_referral_id` token is appended to the URL.',
  })
  .input(ReferralDataSchema)
  .output(CreateReferralDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerPartnerReferralsPartnerReferralId = os
  .route({
    method: 'GET',
    path: '/v2/customer/partner-referrals/{partner_referral_id}',
    tags: ['partner-referrals'],
    summary: 'Show referral data',
    description:
      'Shows details by ID for referral data that was shared by the partner or API caller.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows referral data.',
  })
  .input(type({ partner_referral_id: type('string') }))
  .output(ReferralDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
