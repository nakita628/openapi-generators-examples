import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBCluster',
    description:
      "<p>Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted.</p> <p/>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBClusterIdentifier: z.string(),
      SkipFinalSnapshot: z.stringbool().exactOptional(),
      FinalDBSnapshotIdentifier: z.string().exactOptional(),
      Action: z.literal('DeleteDBCluster'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBCluster',
    description:
      "<p>Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted.</p> <p/>",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteDBCluster'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
