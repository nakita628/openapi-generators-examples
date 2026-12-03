import { os } from '@orpc/server'
import { CashOutInfoSchema, CashOutSchema } from '../components'

export const postCashouts = os
  .route({
    method: 'POST',
    path: '/cashouts',
    tags: ['CashOut'],
    summary: 'Initiate a cashout',
    description:
      'Initiates a [cashout](https://docs.adyen.com/platforms/cash-out-instantly) request.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(CashOutInfoSchema)
  .output(CashOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
