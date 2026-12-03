import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionFailoverDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=FailoverDBCluster',
    description:
      '<p>Forces a failover for a cluster.</p> <p>A failover for a cluster promotes one of the Amazon DocumentDB replicas (read-only instances) in the cluster to be the primary instance (the cluster writer).</p> <p>If the primary instance fails, Amazon DocumentDB automatically fails over to an Amazon DocumentDB replica, if one exists. You can force a failover when you want to simulate a failure of a primary instance for testing.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBClusterIdentifier: v.optional(v.string()),
      TargetDBInstanceIdentifier: v.optional(v.string()),
      Action: v.literal('FailoverDBCluster'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionFailoverDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=FailoverDBCluster',
    description:
      '<p>Forces a failover for a cluster.</p> <p>A failover for a cluster promotes one of the Amazon DocumentDB replicas (read-only instances) in the cluster to be the primary instance (the cluster writer).</p> <p>If the primary instance fails, Amazon DocumentDB automatically fails over to an Amazon DocumentDB replica, if one exists. You can force a failover when you want to simulate a failure of a primary instance for testing.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('FailoverDBCluster'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
