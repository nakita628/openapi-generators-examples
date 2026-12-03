import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ remote: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
