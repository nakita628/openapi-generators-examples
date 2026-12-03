import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilesUnderRetentionSchema, RetentionPolicyAssignmentSchema } from '../components'

const t = initTRPC.create()

export const retentionPolicyAssignmentsRouter = t.router({
  postRetentionPolicyAssignments: t.procedure
    .input(
      z.object({
        policy_id: z
          .string()
          .meta({ description: 'The ID of the retention policy to assign.', examples: ['173463'] }),
        assign_to: z
          .object({
            type: z
              .enum(['enterprise', 'folder', 'metadata_template'])
              .meta({
                description: 'The type of item to assign the policy to.',
                examples: ['metadata_template'],
              }),
            id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
                examples: ['6564564'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The item to assign the policy to.' }),
        filter_fields: z
          .array(
            z.object({
              field: z
                .string()
                .meta({
                  description: 'The metadata attribute key id.',
                  examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                  examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
          })
          .exactOptional(),
        start_date_field: z
          .string()
          .meta({
            description:
              "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
            examples: ['upload_date'],
          })
          .exactOptional(),
      }),
    )
    .output(RetentionPolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentId: t.procedure
    .input(
      z.object({
        retention_policy_assignment_id: z.string(),
        fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(RetentionPolicyAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentId: t.procedure
    .input(z.object({ retention_policy_assignment_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention: t.procedure
    .input(
      z.object({
        retention_policy_assignment_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(FilesUnderRetentionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention: t.procedure
    .input(
      z.object({
        retention_policy_assignment_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(FilesUnderRetentionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
