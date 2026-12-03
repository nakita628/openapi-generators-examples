import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'query?': type('string'),
      'sort?': type('string'),
      'direction?': type("'ASC' | 'DESC'"),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(HubsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
