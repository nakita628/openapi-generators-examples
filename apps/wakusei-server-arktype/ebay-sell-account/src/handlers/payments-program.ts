import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PaymentsProgramOnboardingResponseSchema,
  PaymentsProgramResponseSchema,
} from '../components'

export const getPaymentsProgramMarketplaceIdPaymentsProgramType = os
  .route({
    method: 'GET',
    path: '/payments_program/{marketplace_id}/{payments_program_type}',
    tags: ['payments_program'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is no longer applicable, as all seller accounts globally have been enabled for the new eBay payment and checkout flow.</span><br/><br/>This method returns whether or not the user is opted-in to the specified payments program. Sellers opt-in to payments programs by marketplace and you use the <b>marketplace_id</b> path parameter to specify the marketplace of the status flag you want returned.',
    successDescription: 'Success',
  })
  .input(type({ marketplace_id: type('string'), payments_program_type: type('string') }))
  .output(PaymentsProgramResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboarding = os
  .route({
    method: 'GET',
    path: '/payments_program/{marketplace_id}/{payments_program_type}/onboarding',
    tags: ['onboarding'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is no longer applicable, as all seller accounts globally have been enabled for the new eBay payment and checkout flow.</span><br/><br/>This method retrieves a seller\'s onboarding status for a payments program for a specified marketplace. The overall onboarding status of the seller and the status of each onboarding step is returned.',
    successDescription: 'Success',
  })
  .input(type({ marketplace_id: type('string'), payments_program_type: type('string') }))
  .output(PaymentsProgramOnboardingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
