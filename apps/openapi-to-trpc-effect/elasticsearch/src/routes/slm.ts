import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  SlmTypesConfigurationSchema,
  SlmTypesRetentionSchema,
  SlmTypesSnapshotLifecycleSchema,
  SlmTypesSnapshotPolicyStatsSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesLifecycleOperationModeSchema,
  TypesNameSchema,
  TypesNamesSchema,
  WatcherTypesCronExpressionSchema,
} from '../components'

const t = initTRPC.create()

export const slmRouter = t.router({
  getSlmPolicyPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: TypesNamesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, SlmTypesSnapshotLifecycleSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSlmPolicyPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          config: Schema.optionalKey(
            SlmTypesConfigurationSchema.annotate({
              description: 'Configuration for each snapshot created by the policy.',
            }),
          ),
          name: Schema.optionalKey(
            TypesNameSchema.annotate({
              description:
                'Name automatically assigned to each snapshot created by the policy. Date math is supported. To prevent conflicting snapshot names, a UUID is automatically appended to each snapshot name.',
            }),
          ),
          repository: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Repository used to store snapshots created by this policy. This repository must exist prior to the policy’s creation. You can create a repository using the snapshot repository API.',
            }),
          ),
          retention: Schema.optionalKey(
            SlmTypesRetentionSchema.annotate({
              description:
                'Retention rules used to retain and delete snapshots created by the policy.',
            }),
          ),
          schedule: Schema.optionalKey(
            WatcherTypesCronExpressionSchema.annotate({
              description:
                'Periodic or absolute schedule at which the policy creates snapshots. SLM applies schedule changes immediately.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSlmPolicyPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSlmPolicyPolicyIdExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ snapshot_name: TypesNameSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSlmExecuteRetention: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlmPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, SlmTypesSnapshotLifecycleSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlmStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          retention_deletion_time: TypesDurationSchema,
          retention_deletion_time_millis: TypesDurationValueUnitMillisSchema,
          retention_failed: Schema.Number,
          retention_runs: Schema.Number,
          retention_timed_out: Schema.Number,
          total_snapshots_deleted: Schema.Number,
          total_snapshot_deletion_failures: Schema.Number,
          total_snapshots_failed: Schema.Number,
          total_snapshots_taken: Schema.Number,
          policy_stats: Schema.Array(SlmTypesSnapshotPolicyStatsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlmStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ operation_mode: TypesLifecycleOperationModeSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSlmStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSlmStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
