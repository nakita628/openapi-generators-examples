import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeDBClusterSnapshotAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDBClusterSnapshotAttributes',
    description:
      '<p>Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When you share snapshots with other Amazon Web Services accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterSnapshotIdentifier: type('string'),
      Action: type("'DescribeDBClusterSnapshotAttributes'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDBClusterSnapshotAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDBClusterSnapshotAttributes',
    description:
      '<p>Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When you share snapshots with other Amazon Web Services accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p>',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'DescribeDBClusterSnapshotAttributes'"), Version: type("'2014-10-31'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
