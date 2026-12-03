import { os } from '@orpc/server'
import { DisableRequestSchema, DisableResultSchema } from '../components'

export const postDisable = os
  .route({
    method: 'POST',
    path: '/disable',
    tags: ['General'],
    summary: 'Disable stored payment details',
    description:
      'Disables stored payment details to stop charging a shopper with this particular recurring detail ID.\n\nFor more information, refer to [Disable stored details](https://docs.adyen.com/online-payments/classic-integrations/classic-api-integration/tokenization/disable-stored-details).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DisableRequestSchema)
  .output(DisableResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
