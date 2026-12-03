import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetNetworkTokenResponseSchema } from '../components'

export const getNetworkTokensNetworkTokenId = os
  .route({
    method: 'GET',
    path: '/networkTokens/{networkTokenId}',
    tags: ['Network tokens'],
    summary: 'Get a network token',
    description: 'Returns the details of a network token.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(type({ networkTokenId: type('string') }))
  .output(GetNetworkTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNetworkTokensNetworkTokenId = os
  .route({
    method: 'PATCH',
    path: '/networkTokens/{networkTokenId}',
    tags: ['Network tokens'],
    summary: 'Update a network token',
    description: 'Updates the status of the network token.',
    successStatus: 202,
    successDescription:
      'No Content - look at the actual response code for the status of the request. ',
  })
  .input(
    type({
      networkTokenId: type('string'),
      'status?': type("'active' | 'suspended' | 'closed'").describe(
        'The new status of the network token. Possible values: **active**, **suspended**, **closed**. The **closed** status is final and cannot be changed.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
