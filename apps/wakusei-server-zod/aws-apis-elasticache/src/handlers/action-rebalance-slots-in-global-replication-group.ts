import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRebalanceSlotsInGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=RebalanceSlotsInGlobalReplicationGroup',
    description:
      'Redistribute slots to ensure uniform distribution across existing shards in the cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalReplicationGroupId: z.string(),
      ApplyImmediately: z.stringbool(),
      Action: z.literal('RebalanceSlotsInGlobalReplicationGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRebalanceSlotsInGlobalReplicationGroup = os
  .route({
    method: 'POST',
    path: '/#Action=RebalanceSlotsInGlobalReplicationGroup',
    description:
      'Redistribute slots to ensure uniform distribution across existing shards in the cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('RebalanceSlotsInGlobalReplicationGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
