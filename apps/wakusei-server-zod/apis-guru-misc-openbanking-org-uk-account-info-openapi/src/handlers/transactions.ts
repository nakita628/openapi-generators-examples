import { os } from '@orpc/server'
import * as z from 'zod'
import { OBReadTransaction6Schema } from '../components'

export const getTransactions = os
  .route({
    method: 'GET',
    path: '/transactions',
    tags: ['Transactions'],
    summary: 'Get Transactions',
    successDescription: 'Transactions Read',
  })
  .input(
    z.object({
      fromBookingDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      toBookingDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(OBReadTransaction6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
