import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        policy_id: TypesNamesSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.record(v.string(), SlmTypesSnapshotLifecycleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSlmPolicyPolicyId: t.procedure
    .input(
      v.object({
        policy_id: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        config: v.optional(
          v.pipe(
            SlmTypesConfigurationSchema,
            v.description('Configuration for each snapshot created by the policy.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            TypesNameSchema,
            v.description(
              'Name automatically assigned to each snapshot created by the policy. Date math is supported. To prevent conflicting snapshot names, a UUID is automatically appended to each snapshot name.',
            ),
          ),
        ),
        repository: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Repository used to store snapshots created by this policy. This repository must exist prior to the policy’s creation. You can create a repository using the snapshot repository API.',
            ),
          ),
        ),
        retention: v.optional(
          v.pipe(
            SlmTypesRetentionSchema,
            v.description(
              'Retention rules used to retain and delete snapshots created by the policy.',
            ),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            WatcherTypesCronExpressionSchema,
            v.description(
              'Periodic or absolute schedule at which the policy creates snapshots. SLM applies schedule changes immediately.',
            ),
          ),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSlmPolicyPolicyId: t.procedure
    .input(
      v.object({
        policy_id: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSlmPolicyPolicyIdExecute: t.procedure
    .input(
      v.object({
        policy_id: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.object({ snapshot_name: TypesNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSlmExecuteRetention: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlmPolicy: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.record(v.string(), SlmTypesSnapshotLifecycleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlmStats: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        retention_deletion_time: TypesDurationSchema,
        retention_deletion_time_millis: TypesDurationValueUnitMillisSchema,
        retention_failed: v.number(),
        retention_runs: v.number(),
        retention_timed_out: v.number(),
        total_snapshots_deleted: v.number(),
        total_snapshot_deletion_failures: v.number(),
        total_snapshots_failed: v.number(),
        total_snapshots_taken: v.number(),
        policy_stats: v.array(SlmTypesSnapshotPolicyStatsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlmStatus: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.object({ operation_mode: TypesLifecycleOperationModeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSlmStart: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSlmStop: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
