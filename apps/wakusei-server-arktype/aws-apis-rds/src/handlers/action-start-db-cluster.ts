import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionStartDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=StartDBCluster',
    description:
      '<p>Starts an Amazon Aurora DB cluster that was stopped using the Amazon Web Services console, the stop-db-cluster CLI command, or the StopDBCluster action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-cluster-stop-start.html"> Stopping and Starting an Aurora Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterIdentifier: type('string'),
      Action: type("'StartDBCluster'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStartDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=StartDBCluster',
    description:
      '<p>Starts an Amazon Aurora DB cluster that was stopped using the Amazon Web Services console, the stop-db-cluster CLI command, or the StopDBCluster action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-cluster-stop-start.html"> Stopping and Starting an Aurora Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'StartDBCluster'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
