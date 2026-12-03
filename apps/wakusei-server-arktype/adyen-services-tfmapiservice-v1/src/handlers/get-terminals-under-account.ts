import { os } from '@orpc/server'
import {
  GetTerminalsUnderAccountRequestSchema,
  GetTerminalsUnderAccountResponseSchema,
} from '../components'

export const postGetTerminalsUnderAccount = os
  .route({
    method: 'POST',
    path: '/getTerminalsUnderAccount',
    tags: ['General'],
    summary: 'Get the list of terminals',
    description:
      'Returns a list of payment terminals associated with a company account, merchant account, or store. The response shows whether the terminals are in the inventory, or in-store (ready for boarding or already boarded).\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(GetTerminalsUnderAccountRequestSchema)
  .output(GetTerminalsUnderAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
