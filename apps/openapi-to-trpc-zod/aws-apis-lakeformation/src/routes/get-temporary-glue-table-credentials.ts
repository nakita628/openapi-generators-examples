import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuditContextStringSchema,
  GetTemporaryGlueTableCredentialsResponseSchema,
  PermissionSchema,
  PermissionTypeSchema,
} from '../components'

const t = initTRPC.create()

export const GetTemporaryGlueTableCredentialsRouter = t.router({
  postGetTemporaryGlueTableCredentials: t.procedure
    .input(
      z.object({
        TableArn: z
          .string()
          .meta({
            description:
              'The ARN identifying a table in the Data Catalog for the temporary credentials request.',
          }),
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
              'A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
          }),
      }),
    )
    .output(GetTemporaryGlueTableCredentialsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
