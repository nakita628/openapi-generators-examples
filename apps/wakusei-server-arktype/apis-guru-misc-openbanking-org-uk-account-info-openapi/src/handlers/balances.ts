import { os } from '@orpc/server'
import { OBReadBalance1Schema } from '../components'

export const getBalances = os
  .route({
    method: 'GET',
    path: '/balances',
    tags: ['Balances'],
    summary: 'Get Balances',
    successDescription: 'Balances Read',
  })
  .output(OBReadBalance1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
