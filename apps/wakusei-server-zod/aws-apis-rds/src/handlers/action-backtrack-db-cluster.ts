import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionBacktrackDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=BacktrackDBCluster',
    description:
      '<p>Backtracks a DB cluster to a specific time, without creating a new DB cluster.</p> <p>For more information on backtracking, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Managing.Backtrack.html"> Backtracking an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action applies only to Aurora MySQL DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBClusterIdentifier: z.string(),
      BacktrackTo: z.iso.datetime({ offset: true }),
      Force: z.stringbool().exactOptional(),
      UseEarliestTimeOnPointInTimeUnavailable: z.stringbool().exactOptional(),
      Action: z.literal('BacktrackDBCluster'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionBacktrackDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=BacktrackDBCluster',
    description:
      '<p>Backtracks a DB cluster to a specific time, without creating a new DB cluster.</p> <p>For more information on backtracking, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Managing.Backtrack.html"> Backtracking an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action applies only to Aurora MySQL DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('BacktrackDBCluster'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
