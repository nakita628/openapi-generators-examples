import { os } from '@orpc/server'
import * as z from 'zod'
import { ClaimDevicesByClaimCodeResponseSchema } from '../components'

export const putClaimsClaimCode = os
  .route({
    method: 'PUT',
    path: '/claims/{claimCode}',
    description:
      'Adds device(s) to your account (i.e., claim one or more devices) if and only if you\n received a claim code with the device(s).',
    successDescription: 'Success',
  })
  .input(z.object({ claimCode: z.string() }))
  .output(ClaimDevicesByClaimCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
