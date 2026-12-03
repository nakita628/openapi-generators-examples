import { os } from '@orpc/server'
import * as v from 'valibot'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['metadata'],
    summary: 'Return Running Software Version.',
    description:
      'This endpoint returns the version of Ory Hydra.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the version will never\nrefer to the cluster state, only to a single instance.',
    successDescription: 'Returns the Ory Hydra version.',
  })
  .output(
    v.partial(
      v.object({ version: v.pipe(v.string(), v.description('The version of Ory Hydra.')) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
