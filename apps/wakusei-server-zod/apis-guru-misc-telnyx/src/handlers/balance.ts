import { os } from '@orpc/server'
import * as z from 'zod'
import { UserBalanceSchema } from '../components'

export const getBalance = os
  .route({
    method: 'GET',
    path: '/balance',
    tags: ['Billing'],
    summary: 'Retrieve user balance details',
    successDescription: 'Retrieve user balance details',
  })
  .output(z.object({ data: UserBalanceSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
