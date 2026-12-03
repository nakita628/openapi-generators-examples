import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateVolumePermissionListSchema,
  SecurityGroupNameSchema,
  StringSchema,
} from '../components'

export const getActionModifySnapshotAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifySnapshotAttribute',
    description:
      '<p>Adds or removes permission settings for the specified snapshot. You may add or remove specified Amazon Web Services account IDs from a snapshot\'s list of create volume permissions, but you cannot do both in a single operation. If you need to both add and remove account IDs for a snapshot, you must use multiple operations. You can make up to 500 modifications to a snapshot in a single operation.</p> <p>Encrypted snapshots and snapshots with Amazon Web Services Marketplace product codes cannot be made public. Snapshots encrypted with your default KMS key cannot be shared with other accounts.</p> <p>For more information about modifying snapshot permissions, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-modifying-snapshot-permissions.html">Share a snapshot</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'Attribute?': type("'productCodes' | 'createVolumePermission'"),
      'CreateVolumePermission?': type({
        'Add?': type(CreateVolumePermissionListSchema).and(
          type('unknown').describe(
            'Adds the specified Amazon Web Services account ID or group to the list.',
          ),
        ),
        'Remove?': type(CreateVolumePermissionListSchema).and(
          type('unknown').describe(
            'Removes the specified Amazon Web Services account ID or group from the list.',
          ),
        ),
      }).describe('Describes modifications to the list of create volume permissions for a volume.'),
      'UserGroup?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SecurityGroupNameSchema).and('unknown')).array(),
      ),
      'OperationType?': type("'add' | 'remove'"),
      SnapshotId: type('string'),
      'UserId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifySnapshotAttribute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifySnapshotAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ModifySnapshotAttribute',
    description:
      '<p>Adds or removes permission settings for the specified snapshot. You may add or remove specified Amazon Web Services account IDs from a snapshot\'s list of create volume permissions, but you cannot do both in a single operation. If you need to both add and remove account IDs for a snapshot, you must use multiple operations. You can make up to 500 modifications to a snapshot in a single operation.</p> <p>Encrypted snapshots and snapshots with Amazon Web Services Marketplace product codes cannot be made public. Snapshots encrypted with your default KMS key cannot be shared with other accounts.</p> <p>For more information about modifying snapshot permissions, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-modifying-snapshot-permissions.html">Share a snapshot</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifySnapshotAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
