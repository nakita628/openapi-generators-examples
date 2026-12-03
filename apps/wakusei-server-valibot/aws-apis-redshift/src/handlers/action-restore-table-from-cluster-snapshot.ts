import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRestoreTableFromClusterSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreTableFromClusterSnapshot',
    description:
      '<p>Creates a new table from a table in an Amazon Redshift cluster snapshot. You must create the new table within the Amazon Redshift cluster that the snapshot was taken from.</p> <p>You cannot use <code>RestoreTableFromClusterSnapshot</code> to restore a table with the same name as an existing table in an Amazon Redshift cluster. That is, you cannot overwrite an existing table in a cluster with a restored table. If you want to replace your original table with a new, restored table, then rename or drop your original table before you call <code>RestoreTableFromClusterSnapshot</code>. When you have renamed your original table, then you can pass the original name of the table as the <code>NewTableName</code> parameter value in the call to <code>RestoreTableFromClusterSnapshot</code>. This way, you can replace the original table with the table created from the snapshot.</p> <p>You can\'t use this operation to restore tables with <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html#t_Sorting_data-interleaved">interleaved sort keys</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      SnapshotIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      SourceDatabaseName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      SourceSchemaName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      SourceTableName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      TargetDatabaseName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      TargetSchemaName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      NewTableName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      EnableCaseSensitiveIdentifier: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('RestoreTableFromClusterSnapshot'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreTableFromClusterSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreTableFromClusterSnapshot',
    description:
      '<p>Creates a new table from a table in an Amazon Redshift cluster snapshot. You must create the new table within the Amazon Redshift cluster that the snapshot was taken from.</p> <p>You cannot use <code>RestoreTableFromClusterSnapshot</code> to restore a table with the same name as an existing table in an Amazon Redshift cluster. That is, you cannot overwrite an existing table in a cluster with a restored table. If you want to replace your original table with a new, restored table, then rename or drop your original table before you call <code>RestoreTableFromClusterSnapshot</code>. When you have renamed your original table, then you can pass the original name of the table as the <code>NewTableName</code> parameter value in the call to <code>RestoreTableFromClusterSnapshot</code>. This way, you can replace the original table with the table created from the snapshot.</p> <p>You can\'t use this operation to restore tables with <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html#t_Sorting_data-interleaved">interleaved sort keys</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('RestoreTableFromClusterSnapshot'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
