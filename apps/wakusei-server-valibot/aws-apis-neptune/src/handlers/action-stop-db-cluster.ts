import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionStopDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=StopDBCluster',
    description:
      "<p>Stops an Amazon Neptune DB cluster. When you stop a DB cluster, Neptune retains the DB cluster's metadata, including its endpoints and DB parameter groups.</p> <p>Neptune also retains the transaction logs so you can do a point-in-time restore if necessary.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBClusterIdentifier: v.string(),
      Action: v.literal('StopDBCluster'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStopDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=StopDBCluster',
    description:
      "<p>Stops an Amazon Neptune DB cluster. When you stop a DB cluster, Neptune retains the DB cluster's metadata, including its endpoints and DB parameter groups.</p> <p>Neptune also retains the transaction logs so you can do a point-in-time restore if necessary.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('StopDBCluster'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
