import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionStopDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=StopDBCluster',
    description:
      '<p>Stops an Amazon Aurora DB cluster. When you stop a DB cluster, Aurora retains the DB cluster\'s metadata, including its endpoints and DB parameter groups. Aurora also retains the transaction logs so you can do a point-in-time restore if necessary.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-cluster-stop-start.html"> Stopping and Starting an Aurora Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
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
      '<p>Stops an Amazon Aurora DB cluster. When you stop a DB cluster, Aurora retains the DB cluster\'s metadata, including its endpoints and DB parameter groups. Aurora also retains the transaction logs so you can do a point-in-time restore if necessary.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-cluster-stop-start.html"> Stopping and Starting an Aurora Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('StopDBCluster'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
