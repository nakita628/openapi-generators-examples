import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AuditContextStringSchema,
  GetTemporaryGluePartitionCredentialsResponseSchema,
  PermissionSchema,
  PermissionTypeSchema,
  ValueStringListSchema,
} from '../components'

export const postGetTemporaryGluePartitionCredentials = os
  .route({
    method: 'POST',
    path: '/GetTemporaryGluePartitionCredentials',
    description:
      'This API is identical to <code>GetTemporaryTableCredentials</code> except that this is used when the target Data Catalog resource is of type Partition. Lake Formation restricts the permission of the vended credentials with the same scope down policy which restricts access to a single Amazon S3 prefix.',
    successDescription: 'Success',
  })
  .input(
    type({
      TableArn: type('string').describe("The ARN of the partitions' table."),
      Partition: type({
        'Values?': type(ValueStringListSchema).and(
          type('unknown').describe('The list of partition values.'),
        ),
      }).describe('Contains a list of values defining partitions.'),
      'Permissions?': type(PermissionSchema)
        .array()
        .describe(
          'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
        ),
      'DurationSeconds?': type('number.integer >= 900 & number.integer <= 43200').describe(
        'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
      ),
      'AuditContext?': type({
        'AdditionalAuditContext?': type(AuditContextStringSchema).and(
          type('unknown').describe(
            "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
          ),
        ),
      }).describe('A structure used to include auditing information on the privileged API. '),
      SupportedPermissionTypes: type(type(PermissionTypeSchema).array())
        .and(type('1 <= unknown[] <= 255'))
        .describe(
          'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        ),
    }),
  )
  .output(GetTemporaryGluePartitionCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
