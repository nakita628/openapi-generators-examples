import { os } from '@orpc/server'
import { GetTerminalDetailsRequestSchema, GetTerminalDetailsResponseSchema } from '../components'

export const postGetTerminalDetails = os
  .route({
    method: 'POST',
    path: '/getTerminalDetails',
    tags: ['General'],
    summary: 'Get the details of a terminal',
    description:
      'Returns the details of a payment terminal, including where the terminal is assigned to. The response returns the same details that are provided in the terminal list in your Customer Area and in the Terminal Fleet report.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(GetTerminalDetailsRequestSchema)
  .output(GetTerminalDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
