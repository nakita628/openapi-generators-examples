import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBCluster',
    description:
      "<p>The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted.</p> <p>Note that the DB Cluster cannot be deleted if deletion protection is enabled. To delete it, you must first set its <code>DeletionProtection</code> field to <code>False</code>.</p>",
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
      "<p>The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted.</p> <p>Note that the DB Cluster cannot be deleted if deletion protection is enabled. To delete it, you must first set its <code>DeletionProtection</code> field to <code>False</code>.</p>",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteDBCluster'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
