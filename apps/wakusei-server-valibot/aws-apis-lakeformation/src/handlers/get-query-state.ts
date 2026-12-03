import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetQueryStateResponseSchema } from '../components'

export const postGetQueryState = os
  .route({
    method: 'POST',
    path: '/GetQueryState',
    description:
      'Returns the state of a query previously submitted. Clients are expected to poll <code>GetQueryState</code> to monitor the current state of the planning before retrieving the work units. A query state is only visible to the principal that made the initial call to <code>StartQueryPlanning</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      QueryId: v.pipe(
        v.pipe(v.string(), v.codePoints(36)),
        v.description('The ID of the plan query operation.'),
      ),
    }),
  )
  .output(GetQueryStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
