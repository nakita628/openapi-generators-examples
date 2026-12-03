import { os } from '@orpc/server'
import * as z from 'zod'
import { RoutingNumberListSchema } from '../components'

export const getRoutingNumbers = os
  .route({
    method: 'GET',
    path: '/routing_numbers',
    summary: 'List Routing Numbers',
    description:
      'You can use this API to confirm if a routing number is valid, such as when a user is providing you with bank account details. Since routing numbers uniquely identify a bank, this will always return 0 or 1 entry. In Sandbox, the only valid routing number for this method is 110000000.',
    successDescription: 'Routing Number List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      routing_number: z
        .string()
        .length(9)
        .meta({ description: 'Filter financial institutions by routing number.' }),
    }),
  )
  .output(RoutingNumberListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
