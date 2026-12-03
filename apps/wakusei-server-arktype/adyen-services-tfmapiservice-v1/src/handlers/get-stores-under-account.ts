import { os } from '@orpc/server'
import {
  GetStoresUnderAccountRequestSchema,
  GetStoresUnderAccountResponseSchema,
} from '../components'

export const postGetStoresUnderAccount = os
  .route({
    method: 'POST',
    path: '/getStoresUnderAccount',
    tags: ['General'],
    summary: 'Get the stores of an account',
    description:
      'Returns a list of stores associated with a company account or a merchant account, including the status of each store.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(GetStoresUnderAccountRequestSchema)
  .output(GetStoresUnderAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
