import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionFailoverGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=FailoverGlobalReplicationGroup',
    description:
      'Used to failover the primary region to a secondary region. The secondary region will become primary, and all other clusters will become secondary.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalReplicationGroupId: z.string(),
      PrimaryRegion: z.string(),
      PrimaryReplicationGroupId: z.string(),
      Action: z.literal('FailoverGlobalReplicationGroup'),
      Version: z.literal('2015-02-02'),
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
    z.object({
      Action: z.literal('FailoverGlobalReplicationGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
