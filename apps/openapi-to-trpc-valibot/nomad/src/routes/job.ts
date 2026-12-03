import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AllocationListStubSchema,
  DeploymentSchema,
  EvalOptionsSchema,
  EvaluationSchema,
  JobDeregisterResponseSchema,
  JobDispatchResponseSchema,
  JobPlanResponseSchema,
  JobRegisterResponseSchema,
  JobScaleStatusResponseSchema,
  JobSchema,
  JobStabilityResponseSchema,
  JobSummarySchema,
  JobVersionsResponseSchema,
  PeriodicForceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const jobRouter = t.router({
  getJobJobName: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        jobName: v.string(),
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobName: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        jobName: v.string(),
        EnforceIndex: v.optional(v.boolean()),
        EvalPriority: v.optional(v.pipe(v.number(), v.integer())),
        Job: v.optional(JobSchema),
        JobModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Namespace: v.optional(v.string()),
        PolicyOverride: v.optional(v.boolean()),
        PreserveCounts: v.optional(v.boolean()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobJobName: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        jobName: v.string(),
        purge: v.optional(v.boolean()),
        global: v.optional(v.boolean()),
      }),
    )
    .output(JobDeregisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameAllocations: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        jobName: v.string(),
        all: v.optional(v.boolean()),
      }),
    )
    .output(v.array(AllocationListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameDeployment: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        jobName: v.string(),
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameDeployments: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        jobName: v.string(),
        all: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(DeploymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameDispatch: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        jobName: v.string(),
        JobID: v.optional(v.string()),
        Meta: v.optional(v.record(v.string(), v.string())),
        Payload: v.optional(v.string()),
      }),
    )
    .output(JobDispatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameEvaluate: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        jobName: v.string(),
        EvalOptions: v.optional(EvalOptionsSchema),
        JobID: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameEvaluations: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        jobName: v.string(),
      }),
    )
    .output(v.array(EvaluationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNamePeriodicForce: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        jobName: v.string(),
      }),
    )
    .output(PeriodicForceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNamePlan: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        jobName: v.string(),
        Diff: v.optional(v.boolean()),
        Job: v.optional(JobSchema),
        Namespace: v.optional(v.string()),
        PolicyOverride: v.optional(v.boolean()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
      }),
    )
    .output(JobPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameRevert: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        jobName: v.string(),
        ConsulToken: v.optional(v.string()),
        EnforcePriorVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        JobID: v.optional(v.string()),
        JobVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        VaultToken: v.optional(v.string()),
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameScale: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        jobName: v.string(),
      }),
    )
    .output(JobScaleStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameScale: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        jobName: v.string(),
        Count: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        Error: v.optional(v.boolean()),
        Message: v.optional(v.string()),
        Meta: v.optional(v.record(v.string(), v.any())),
        Namespace: v.optional(v.string()),
        PolicyOverride: v.optional(v.boolean()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        Target: v.optional(v.record(v.string(), v.string())),
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameStable: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        jobName: v.string(),
        JobID: v.optional(v.string()),
        JobVersion: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        Stable: v.optional(v.boolean()),
      }),
    )
    .output(JobStabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameSummary: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        jobName: v.string(),
      }),
    )
    .output(JobSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameVersions: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        jobName: v.string(),
        diffs: v.optional(v.boolean()),
      }),
    )
    .output(JobVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
