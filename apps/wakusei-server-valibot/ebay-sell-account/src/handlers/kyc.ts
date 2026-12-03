import { os } from '@orpc/server'
import { KycResponseSchema } from '../components'

export const getKyc = os
  .route({
    method: 'GET',
    path: '/kyc',
    tags: ['kyc'],
    description:
      '<span class="tablenote"><b>Note:</b>This method was originally created to see which onboarding requirements were still pending for sellers being onboarded for eBay managed payments, but now that all seller accounts are onboarded globally, this method should now just returne an empty payload with a <code>204 No Content</code> HTTP status code. </span>',
  })
  .output(KycResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
