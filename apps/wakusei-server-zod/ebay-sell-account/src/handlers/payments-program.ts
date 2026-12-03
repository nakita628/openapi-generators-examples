import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ marketplace_id: z.string(), payments_program_type: z.string() }))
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
  .input(z.object({ marketplace_id: z.string(), payments_program_type: z.string() }))
  .output(PaymentsProgramOnboardingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
