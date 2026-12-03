import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      TableArn: v.pipe(v.string(), v.description("The ARN of the partitions' table.")),
      Partition: v.pipe(
        v.partial(
          v.object({
            Values: v.intersect([
              ValueStringListSchema,
              v.pipe(v.any(), v.description('The list of partition values.')),
            ]),
          }),
        ),
        v.description('Contains a list of values defining partitions.'),
      ),
      Permissions: v.optional(
        v.pipe(
          v.array(PermissionSchema),
          v.description(
            'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
          ),
        ),
      ),
      DurationSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
          v.description(
            'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
          ),
        ),
      ),
      AuditContext: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AdditionalAuditContext: v.intersect([
                AuditContextStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('A structure used to include auditing information on the privileged API. '),
        ),
      ),
      SupportedPermissionTypes: v.pipe(
        v.pipe(v.array(PermissionTypeSchema), v.minLength(1), v.maxLength(255)),
        v.description(
          'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        ),
      ),
    }),
  )
  .output(GetTemporaryGluePartitionCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
