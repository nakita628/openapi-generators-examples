import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserBalanceSchema } from '../components'

export const getBalance = os
  .route({
    method: 'GET',
    path: '/balance',
    tags: ['Billing'],
    summary: 'Retrieve user balance details',
    successDescription: 'Retrieve user balance details',
  })
  .output(type({ 'data?': UserBalanceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
