import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      query: z.string().exactOptional(),
      sort: z.string().default('relevance').exactOptional(),
      direction: z.enum(['ASC', 'DESC']).exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(HubsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
