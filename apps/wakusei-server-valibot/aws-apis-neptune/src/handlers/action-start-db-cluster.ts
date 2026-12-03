import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionStartDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=StartDBCluster',
    description:
      'Starts an Amazon Neptune DB cluster that was stopped using the Amazon console, the Amazon CLI stop-db-cluster command, or the StopDBCluster API.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBClusterIdentifier: v.string(),
      Action: v.literal('StartDBCluster'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStartDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=StartDBCluster',
    description:
      'Starts an Amazon Neptune DB cluster that was stopped using the Amazon console, the Amazon CLI stop-db-cluster command, or the StopDBCluster API.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('StartDBCluster'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
