import { os } from '@orpc/server'
import * as z from 'zod'

export const putConfig = os
  .route({
    method: 'PUT',
    path: '/config',
    tags: ['Pricing Hub Prices'],
    summary: 'Configure External Price Source',
    description:
      'This route facilitates setting up an external price source in Pricing Hub. It also allows you to activate or deactivate that source in a given account. \r\n\r\n>ℹ️ This feature is in closed beta, available only for selected customers. If you have any questions, contact our [Support](https://support.vtex.com/hc/en-us/requests). ',
  })
  .input(
    z.object({
      an: z
        .string()
        .meta({ examples: ['apiexamples'] })
        .exactOptional(),
      active: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
        })
        .exactOptional(),
      appName: z
        .string()
        .meta({
          description: 'Name of the app that communicates with the external pricing source',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
