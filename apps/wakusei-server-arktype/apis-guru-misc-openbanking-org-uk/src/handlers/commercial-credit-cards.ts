import { os } from '@orpc/server'

export const getCommercialCreditCards = os
  .route({
    method: 'GET',
    path: '/commercial-credit-cards',
    tags: ['CCC'],
    description: 'Gets a list of all `Commerical Credit Card` objects.',
    successDescription: 'Successful response with a list of `Commercial Credit Card` data',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
