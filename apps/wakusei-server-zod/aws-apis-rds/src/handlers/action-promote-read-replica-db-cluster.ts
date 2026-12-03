import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionPromoteReadReplicaDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=PromoteReadReplicaDBCluster',
    description: 'Promotes a read replica DB cluster to a standalone DB cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBClusterIdentifier: z.string(),
      Action: z.literal('PromoteReadReplicaDBCluster'),
      Version: z.literal('2014-10-31'),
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
    z.object({
      Action: z.literal('PromoteReadReplicaDBCluster'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
