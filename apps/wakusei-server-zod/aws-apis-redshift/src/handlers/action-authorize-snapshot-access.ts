import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAuthorizeSnapshotAccess = os
  .route({
    method: 'GET',
    path: '/#Action=AuthorizeSnapshotAccess',
    description:
      '<p>Authorizes the specified Amazon Web Services account to restore the specified snapshot.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
      SnapshotArn: z.string().max(2147483647).exactOptional(),
      SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
      AccountWithRestoreAccess: z.string().max(2147483647),
      Action: z.literal('AuthorizeSnapshotAccess'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAuthorizeSnapshotAccess = os
  .route({
    method: 'POST',
    path: '/#Action=AuthorizeSnapshotAccess',
    description:
      '<p>Authorizes the specified Amazon Web Services account to restore the specified snapshot.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('AuthorizeSnapshotAccess'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
