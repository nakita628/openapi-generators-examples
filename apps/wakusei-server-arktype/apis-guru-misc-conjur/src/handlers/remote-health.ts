import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRemoteHealthRemote = os
  .route({
    method: 'GET',
    path: '/remote_health/{remote}',
    tags: ['status'],
    summary: 'Health info about a given Conjur Enterprise server',
    description:
      'Use the remote_health route to check the health of any Conjur Enterprise Server from any other Conjur Enterprise Server.\nWith this route, you can check master health relative to a follower, or follower health relative\nto a standby, and so on.\n',
    successDescription: 'The tests were successful',
  })
  .input(type({ remote: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
