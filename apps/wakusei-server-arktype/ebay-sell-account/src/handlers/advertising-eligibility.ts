import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'program_types?': type('string') }))
  .output(SellerEligibilityMultiProgramResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
