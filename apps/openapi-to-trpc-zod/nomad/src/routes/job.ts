import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        jobName: z.string(),
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobName: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        jobName: z.string(),
        EnforceIndex: z.boolean().exactOptional(),
        EvalPriority: z.int().exactOptional(),
        Job: JobSchema.exactOptional(),
        JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Namespace: z.string().exactOptional(),
        PolicyOverride: z.boolean().exactOptional(),
        PreserveCounts: z.boolean().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobJobName: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        jobName: z.string(),
        purge: z.boolean().exactOptional(),
        global: z.boolean().exactOptional(),
      }),
    )
    .output(JobDeregisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameAllocations: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        jobName: z.string(),
        all: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(AllocationListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameDeployment: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        jobName: z.string(),
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameDeployments: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        jobName: z.string(),
        all: z.int().exactOptional(),
      }),
    )
    .output(z.array(DeploymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameDispatch: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        jobName: z.string(),
        JobID: z.string().exactOptional(),
        Meta: z.record(z.string(), z.string()).exactOptional(),
        Payload: z.string().exactOptional(),
      }),
    )
    .output(JobDispatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameEvaluate: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        jobName: z.string(),
        EvalOptions: EvalOptionsSchema.exactOptional(),
        JobID: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameEvaluations: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        jobName: z.string(),
      }),
    )
    .output(z.array(EvaluationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNamePeriodicForce: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        jobName: z.string(),
      }),
    )
    .output(PeriodicForceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNamePlan: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        jobName: z.string(),
        Diff: z.boolean().exactOptional(),
        Job: JobSchema.exactOptional(),
        Namespace: z.string().exactOptional(),
        PolicyOverride: z.boolean().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
    )
    .output(JobPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameRevert: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        jobName: z.string(),
        ConsulToken: z.string().exactOptional(),
        EnforcePriorVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
        JobID: z.string().exactOptional(),
        JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        VaultToken: z.string().exactOptional(),
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameScale: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        jobName: z.string(),
      }),
    )
    .output(JobScaleStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameScale: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        jobName: z.string(),
        Count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        Error: z.boolean().exactOptional(),
        Message: z.string().exactOptional(),
        Meta: z.record(z.string(), z.any()).exactOptional(),
        Namespace: z.string().exactOptional(),
        PolicyOverride: z.boolean().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        Target: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameStable: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        jobName: z.string(),
        JobID: z.string().exactOptional(),
        JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        Stable: z.boolean().exactOptional(),
      }),
    )
    .output(JobStabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameSummary: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        jobName: z.string(),
      }),
    )
    .output(JobSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameVersions: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        jobName: z.string(),
        diffs: z.boolean().exactOptional(),
      }),
    )
    .output(JobVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
