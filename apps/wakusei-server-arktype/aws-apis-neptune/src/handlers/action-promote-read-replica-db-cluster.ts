import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionPromoteReadReplicaDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=PromoteReadReplicaDBCluster',
    description: 'Not supported.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterIdentifier: type('string'),
      Action: type("'PromoteReadReplicaDBCluster'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPromoteReadReplicaDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=PromoteReadReplicaDBCluster',
    description: 'Not supported.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'PromoteReadReplicaDBCluster'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
