import { os } from '@orpc/server'
import * as z from 'zod'
import { OBReadTransaction6Schema } from '../components'

export const getTransactions = os
  .route({
    method: 'GET',
    path: '/transactions',
    tags: ['Transactions'],
    summary: 'Get Transactions',
    description:
      'Enables an AISP to retrieve transaction information for account(s) that the PSU has consented to.',
    successDescription: 'Transactions Read',
  })
  .input(
    z.object({
      fromBookingDateTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2026-01-01T00:00:00'] })
        .exactOptional(),
      toBookingDateTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2026-12-31T23:59:59'] })
        .exactOptional(),
    }),
  )
  .output(OBReadTransaction6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
