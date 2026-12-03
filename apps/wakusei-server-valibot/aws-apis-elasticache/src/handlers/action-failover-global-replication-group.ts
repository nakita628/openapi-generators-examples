import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionFailoverGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=FailoverGlobalReplicationGroup',
    description:
      'Used to failover the primary region to a secondary region. The secondary region will become primary, and all other clusters will become secondary.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GlobalReplicationGroupId: v.string(),
      PrimaryRegion: v.string(),
      PrimaryReplicationGroupId: v.string(),
      Action: v.literal('FailoverGlobalReplicationGroup'),
      Version: v.literal('2015-02-02'),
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
  .input(
    v.object({
      Action: v.literal('FailoverGlobalReplicationGroup'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
