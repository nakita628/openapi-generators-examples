import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCheckDNSAvailability = os
  .route({
    method: 'GET',
    path: '/#Action=CheckDNSAvailability',
    description: 'Checks if the specified CNAME is available.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CNAMEPrefix: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(63)),
      Action: v.literal('CheckDNSAvailability'),
      Version: v.literal('2010-12-01'),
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
  .input(v.object({ Action: v.literal('CheckDNSAvailability'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
