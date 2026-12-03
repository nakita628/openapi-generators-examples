import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionFailoverGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=FailoverGlobalReplicationGroup',
    description:
      'Used to failover the primary region to a secondary region. The secondary region will become primary, and all other clusters will become secondary.',
    successDescription: 'Success',
  })
  .input(
    type({
      GlobalReplicationGroupId: type('string'),
      PrimaryRegion: type('string'),
      PrimaryReplicationGroupId: type('string'),
      Action: type("'FailoverGlobalReplicationGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionFailoverGlobalReplicationGroup = os
  .route({
    method: 'POST',
    path: '/#Action=FailoverGlobalReplicationGroup',
    description:
      'Used to failover the primary region to a secondary region. The secondary region will become primary, and all other clusters will become secondary.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'FailoverGlobalReplicationGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
