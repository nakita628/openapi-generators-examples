import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

export const getActionCopyDBClusterSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=CopyDBClusterSnapshot',
    description:
      '<p>Copies a snapshot of a DB cluster.</p> <p>To copy a DB cluster snapshot from a shared manual DB cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared DB cluster snapshot.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      SourceDBClusterSnapshotIdentifier: type('string'),
      TargetDBClusterSnapshotIdentifier: type('string'),
      'KmsKeyId?': type('string'),
      'PreSignedUrl?': type('string'),
      'CopyTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: type("'CopyDBClusterSnapshot'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCopyDBClusterSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=CopyDBClusterSnapshot',
    description:
      '<p>Copies a snapshot of a DB cluster.</p> <p>To copy a DB cluster snapshot from a shared manual DB cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared DB cluster snapshot.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CopyDBClusterSnapshot'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
