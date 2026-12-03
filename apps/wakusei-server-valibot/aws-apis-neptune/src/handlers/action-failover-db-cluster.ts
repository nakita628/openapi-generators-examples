import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionFailoverDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=FailoverDBCluster',
    description:
      '<p>Forces a failover for a DB cluster.</p> <p>A failover for a DB cluster promotes one of the Read Replicas (read-only instances) in the DB cluster to be the primary instance (the cluster writer).</p> <p>Amazon Neptune will automatically fail over to a Read Replica, if one exists, when the primary instance fails. You can force a failover when you want to simulate a failure of a primary instance for testing. Because each instance in a DB cluster has its own endpoint address, you will need to clean up and re-establish any existing connections that use those endpoint addresses when the failover is complete.</p>',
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
      '<p>Forces a failover for a DB cluster.</p> <p>A failover for a DB cluster promotes one of the Read Replicas (read-only instances) in the DB cluster to be the primary instance (the cluster writer).</p> <p>Amazon Neptune will automatically fail over to a Read Replica, if one exists, when the primary instance fails. You can force a failover when you want to simulate a failure of a primary instance for testing. Because each instance in a DB cluster has its own endpoint address, you will need to clean up and re-establish any existing connections that use those endpoint addresses when the failover is complete.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('FailoverDBCluster'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
