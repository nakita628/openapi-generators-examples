import { os } from '@orpc/server'
import { TransferRouteRequestSchema, TransferRouteResponseSchema } from '../components'

export const postTransferRoutesCalculate = os
  .route({
    method: 'POST',
    path: '/transferRoutes/calculate',
    tags: ['Transfer routes'],
    summary: 'Calculate transfer routes',
    description:
      'Returns available transfer routes based on a combination of transfer `country`, `currency`, `counterparty`, and `priorities`. Use this endpoint to find optimal transfer priorities and associated requirements before you [make a transfer](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(TransferRouteRequestSchema)
  .output(TransferRouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
