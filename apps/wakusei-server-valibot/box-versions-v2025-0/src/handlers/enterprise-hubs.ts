import { os } from '@orpc/server'
import * as v from 'valibot'
import { HubsSchema } from '../components'

export const getEnterpriseHubs = os
  .route({
    method: 'GET',
    path: '/enterprise_hubs',
    tags: ['Box Hubs'],
    summary: 'List all Box Hubs for requesting enterprise',
    description:
      'Retrieves all Box Hubs for a given enterprise.\n\nAdmins or Hub Co-admins of an enterprise\nwith GCM scope can make this call.',
    successDescription: 'Returns all Box Hubs for the given user or enterprise.',
  })
  .input(
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.optional(v.string(), 'relevance')),
      direction: v.optional(v.picklist(['ASC', 'DESC'])),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(HubsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
