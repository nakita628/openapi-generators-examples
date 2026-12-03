import { os } from '@orpc/server'
import * as z from 'zod'

export const getInvoicing = os
  .route({
    method: 'GET',
    path: '/invoicing',
    tags: ['Banks'],
    summary: 'Get invoicing data for a given period (default is the current month).',
    description:
      'You can get all the invoicing data or just specific ones by using the available parameters.<br><br>If no parameters are specified, no invoicing data is returned.<br><br>',
    successDescription: 'standard HTTP response',
  })
  .input(
    z.object({
      min_date: z.iso.date().exactOptional(),
      max_date: z.iso.date().exactOptional(),
      users_synced: z.string().exactOptional(),
      users_bank: z.string().exactOptional(),
      users_bill: z.string().exactOptional(),
      accounts_synced: z.string().exactOptional(),
      subscriptions_synced: z.string().exactOptional(),
      connections_synced: z.string().exactOptional(),
      connections_account: z.string().exactOptional(),
      transfers_synced: z.string().exactOptional(),
      payments_synced: z.string().exactOptional(),
      all: z.string().exactOptional(),
      detail: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
