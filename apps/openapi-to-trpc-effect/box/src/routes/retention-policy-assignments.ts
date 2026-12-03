import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { FilesUnderRetentionSchema, RetentionPolicyAssignmentSchema } from '../components'

const t = initTRPC.create()

export const retentionPolicyAssignmentsRouter = t.router({
  postRetentionPolicyAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: Schema.String.annotate({
            description: 'The ID of the retention policy to assign.',
            jsonSchemaExamples: ['173463'],
          }),
          assign_to: Schema.Struct({
            type: Schema.Literals(['enterprise', 'folder', 'metadata_template']).annotate({
              description: 'The type of item to assign the policy to.',
              jsonSchemaExamples: ['metadata_template'],
            }),
            id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
                jsonSchemaExamples: ['6564564'],
              }),
            ),
          }).annotate({ description: 'The item to assign the policy to.' }),
          filter_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                field: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The metadata attribute key id.',
                    jsonSchemaExamples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                    jsonSchemaExamples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
                  }),
                ),
              }),
            ).annotate({
              description:
                'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
            }),
          ),
          start_date_field: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
              jsonSchemaExamples: ['upload_date'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetentionPolicyAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          retention_policy_assignment_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetentionPolicyAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ retention_policy_assignment_id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          retention_policy_assignment_id: Schema.String,
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilesUnderRetentionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          retention_policy_assignment_id: Schema.String,
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilesUnderRetentionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
