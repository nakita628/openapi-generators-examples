import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilesUnderRetentionSchema, RetentionPolicyAssignmentSchema } from '../components'

const t = initTRPC.create()

export const retentionPolicyAssignmentsRouter = t.router({
  postRetentionPolicyAssignments: t.procedure
    .input(
      v.object({
        policy_id: v.pipe(
          v.string(),
          v.description('The ID of the retention policy to assign.'),
          v.metadata({ examples: ['173463'] }),
        ),
        assign_to: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['enterprise', 'folder', 'metadata_template']),
              v.description('The type of item to assign the policy to.'),
              v.metadata({ examples: ['metadata_template'] }),
            ),
            id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
                ),
                v.metadata({ examples: ['6564564'] }),
              ),
            ),
          }),
          v.description('The item to assign the policy to.'),
        ),
        filter_fields: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  field: v.pipe(
                    v.string(),
                    v.description('The metadata attribute key id.'),
                    v.metadata({ examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description(
                      'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                    ),
                    v.metadata({ examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'] }),
                  ),
                }),
              ),
            ),
            v.description(
              'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
            ),
          ),
        ),
        start_date_field: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
            ),
            v.metadata({ examples: ['upload_date'] }),
          ),
        ),
      }),
    )
    .output(RetentionPolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentId: t.procedure
    .input(
      v.object({
        retention_policy_assignment_id: v.string(),
        fields: v.optional(v.array(v.string())),
      }),
    )
    .output(RetentionPolicyAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentId: t.procedure
    .input(v.object({ retention_policy_assignment_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention: t.procedure
    .input(
      v.object({
        retention_policy_assignment_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(FilesUnderRetentionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention: t.procedure
    .input(
      v.object({
        retention_policy_assignment_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(FilesUnderRetentionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
