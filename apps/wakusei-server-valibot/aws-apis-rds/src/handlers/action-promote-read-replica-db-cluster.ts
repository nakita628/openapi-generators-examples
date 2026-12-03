import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionPromoteReadReplicaDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=PromoteReadReplicaDBCluster',
    description: 'Promotes a read replica DB cluster to a standalone DB cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBClusterIdentifier: v.string(),
      Action: v.literal('PromoteReadReplicaDBCluster'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPromoteReadReplicaDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=PromoteReadReplicaDBCluster',
    description: 'Promotes a read replica DB cluster to a standalone DB cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('PromoteReadReplicaDBCluster'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
