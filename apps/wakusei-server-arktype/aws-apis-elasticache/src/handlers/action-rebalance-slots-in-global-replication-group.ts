import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRebalanceSlotsInGlobalReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=RebalanceSlotsInGlobalReplicationGroup',
    description:
      'Redistribute slots to ensure uniform distribution across existing shards in the cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      GlobalReplicationGroupId: type('string'),
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'RebalanceSlotsInGlobalReplicationGroup'"),
      Version: type("'2015-02-02'"),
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
    type({
      Action: type("'RebalanceSlotsInGlobalReplicationGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
