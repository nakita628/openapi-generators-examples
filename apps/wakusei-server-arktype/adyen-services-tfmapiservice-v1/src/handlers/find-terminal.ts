import { os } from '@orpc/server'
import { FindTerminalRequestSchema, FindTerminalResponseSchema } from '../components'

export const postFindTerminal = os
  .route({
    method: 'POST',
    path: '/findTerminal',
    tags: ['General'],
    summary: 'Get the account or store of a terminal',
    description:
      'Returns the company account, merchant account, or store that a payment terminal is assigned to.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(FindTerminalRequestSchema)
  .output(FindTerminalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
