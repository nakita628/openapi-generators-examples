import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRebalanceSlotsInGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=RebalanceSlotsInGlobalReplicationGroup',
    description:
      'Redistribute slots to ensure uniform distribution across existing shards in the cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GlobalReplicationGroupId: v.string(),
      ApplyImmediately: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      Action: v.literal('RebalanceSlotsInGlobalReplicationGroup'),
      Version: v.literal('2015-02-02'),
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
    v.object({
      Action: v.literal('RebalanceSlotsInGlobalReplicationGroup'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
