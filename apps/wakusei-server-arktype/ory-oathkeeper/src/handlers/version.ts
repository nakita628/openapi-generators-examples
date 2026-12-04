import { os } from '@orpc/server'
import { type } from 'arktype'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['metadata'],
    summary: 'Return Running Software Version.',
    description:
      'This endpoint returns the version of Ory Oathkeeper.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the version will never\nrefer to the cluster state, only to a single instance.',
    successDescription: 'Returns the Ory Oathkeeper version.',
  })
  .output(type({ version: type('string').describe('The version of Ory Oathkeeper.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
