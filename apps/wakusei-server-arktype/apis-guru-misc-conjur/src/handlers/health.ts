import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['status'],
    summary: 'Health info about conjur',
    description:
      'You can request health checks against any cluster node using the Conjur API.\nThese routes do not require authentication.\n\nThe health check attempts an internal HTTP or TCP connection to\neach Conjur Enterprise service. It also attempts a simple transaction against all internal databases.\n',
    successDescription: 'The tests were successful',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
