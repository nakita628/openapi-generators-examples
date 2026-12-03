import { os } from '@orpc/server'
import * as v from 'valibot'
import { SellerEligibilityMultiProgramResponseSchema } from '../components'

export const getAdvertisingEligibility = os
  .route({
    method: 'GET',
    path: '/advertising_eligibility',
    tags: ['advertising_eligibility'],
    description:
      'This method allows developers to check the seller eligibility status for eBay advertising programs.',
    successDescription: 'Success',
  })
  .input(v.object({ program_types: v.optional(v.string()) }))
  .output(SellerEligibilityMultiProgramResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
