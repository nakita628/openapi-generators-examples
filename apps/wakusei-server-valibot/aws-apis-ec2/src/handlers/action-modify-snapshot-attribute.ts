import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Attribute: v.optional(v.picklist(['productCodes', 'createVolumePermission'])),
      CreateVolumePermission: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Add: v.intersect([
                CreateVolumePermissionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Adds the specified Amazon Web Services account ID or group to the list.',
                  ),
                ),
              ]),
              Remove: v.intersect([
                CreateVolumePermissionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Removes the specified Amazon Web Services account ID or group from the list.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Describes modifications to the list of create volume permissions for a volume.',
          ),
        ),
      ),
      UserGroup: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([SecurityGroupNameSchema, v.any()])),
        ),
      ),
      OperationType: v.optional(v.picklist(['add', 'remove'])),
      SnapshotId: v.string(),
      UserId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifySnapshotAttribute'),
      Version: v.literal('2016-11-15'),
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
  .input(
    v.object({ Action: v.literal('ModifySnapshotAttribute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
