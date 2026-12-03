import { os } from '@orpc/server'
import { OBReadBalance1Schema } from '../components'

export const getBalances = os
  .route({
    method: 'GET',
    path: '/balances',
    tags: ['Balances'],
    summary: 'Get Balances',
    description:
      'Enables an AISP to retrieve balance information for account(s) that the PSU has consented to.',
    successDescription: 'Balances Read',
  })
  .output(OBReadBalance1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
