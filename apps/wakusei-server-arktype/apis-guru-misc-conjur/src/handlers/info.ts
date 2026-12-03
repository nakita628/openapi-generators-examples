import { os } from '@orpc/server'
import { type } from 'arktype'

export const getInfo = os
  .route({
    method: 'GET',
    path: '/info',
    tags: ['status'],
    summary: 'Basic information about the Conjur Enterprise server',
    description:
      'Information about the Conjur Enterprise node which was queried against.\n\nIncludes authenticator info, release/version info, configuration details,\ninternal services, and role information.\n',
    successDescription: 'info',
  })
  .output(
    type({
      'authenticators?': type({
        'configured?': 'string[]',
        'enabled?': 'string[]',
        'installed?': 'string[]',
      }),
      'configuration?': type({}),
      'container?': 'string',
      'release?': 'string',
      'role?': 'string',
      'services?': type({}),
      'version?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
