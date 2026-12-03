import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StoragePolicyAssignmentSchema, StoragePolicyAssignmentsSchema } from '../components'

const t = initTRPC.create()

export const storagePolicyAssignmentsRouter = t.router({
  getStoragePolicyAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          resolved_for_type: Schema.Literals(['user', 'enterprise']),
          resolved_for_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoragePolicyAssignmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoragePolicyAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storage_policy: Schema.Struct({
            type: Schema.Literal('storage_policy').annotate({
              description: 'The type to assign.',
              jsonSchemaExamples: ['storage_policy'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of the storage policy to assign.',
              jsonSchemaExamples: ['1434325'],
            }),
          }).annotate({ description: 'The storage policy to assign to the user or\nenterprise.' }),
          assigned_to: Schema.Struct({
            type: Schema.Literals(['user', 'enterprise']).annotate({
              description: 'The type to assign the policy to.',
              jsonSchemaExamples: ['user'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of the user or enterprise.',
              jsonSchemaExamples: ['9987987'],
            }),
          }).annotate({ description: 'The user or enterprise to assign the storage\npolicy to.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoragePolicyAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoragePolicyAssignmentsStoragePolicyAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ storage_policy_assignment_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(StoragePolicyAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoragePolicyAssignmentsStoragePolicyAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storage_policy_assignment_id: Schema.String,
          storage_policy: Schema.Struct({
            type: Schema.Literal('storage_policy').annotate({
              description: 'The type to assign.',
              jsonSchemaExamples: ['storage_policy'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of the storage policy to assign.',
              jsonSchemaExamples: ['1434325'],
            }),
          }).annotate({ description: 'The storage policy to assign to the user or\nenterprise.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoragePolicyAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoragePolicyAssignmentsStoragePolicyAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ storage_policy_assignment_id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
