import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentsSchema } from '../components'

export const getPayments = os
  .route({
    method: 'GET',
    path: '/payments',
    tags: ['payments'],
    description: 'List the payments for this AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(PaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
