import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCheckDNSAvailability = os
  .route({
    method: 'GET',
    path: '/#Action=CheckDNSAvailability',
    description: 'Checks if the specified CNAME is available.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CNAMEPrefix: z.string().min(4).max(63),
      Action: z.literal('CheckDNSAvailability'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCheckDNSAvailability = os
  .route({
    method: 'POST',
    path: '/#Action=CheckDNSAvailability',
    description: 'Checks if the specified CNAME is available.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CheckDNSAvailability'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
