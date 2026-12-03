import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      TableArn: z.string().meta({ description: "The ARN of the partitions' table." }),
      Partition: z
        .object({
          Values: z
            .intersection(
              ValueStringListSchema,
              z.any().meta({ description: 'The list of partition values.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Contains a list of values defining partitions.' }),
      Permissions: z
        .array(PermissionSchema)
        .meta({
          description:
            'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
        })
        .exactOptional(),
      DurationSeconds: z
        .int()
        .min(900)
        .max(43200)
        .meta({
          description:
            'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
        })
        .exactOptional(),
      AuditContext: z
        .object({
          AdditionalAuditContext: z
            .intersection(
              AuditContextStringSchema,
              z
                .any()
                .meta({
                  description:
                    "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'A structure used to include auditing information on the privileged API. ',
        })
        .exactOptional(),
      SupportedPermissionTypes: z
        .array(PermissionTypeSchema)
        .min(1)
        .max(255)
        .meta({
          description:
            'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        }),
    }),
  )
  .output(GetTemporaryGluePartitionCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
