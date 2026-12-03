import { os } from '@orpc/server'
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

export const getJobJobName = os
  .route({ method: 'GET', path: '/job/{jobName}', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobName = os
  .route({ method: 'POST', path: '/job/{jobName}', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobJobName = os
  .route({ method: 'DELETE', path: '/job/{jobName}', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      purge: z.stringbool().exactOptional(),
      global: z.stringbool().exactOptional(),
    }),
  )
  .output(JobDeregisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameAllocations = os
  .route({ method: 'GET', path: '/job/{jobName}/allocations', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
      all: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(AllocationListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameDeployment = os
  .route({ method: 'GET', path: '/job/{jobName}/deployment', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameDeployments = os
  .route({ method: 'GET', path: '/job/{jobName}/deployments', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
      all: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(DeploymentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameDispatch = os
  .route({ method: 'POST', path: '/job/{jobName}/dispatch', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      JobID: z.string().exactOptional(),
      Meta: z.record(z.string(), z.string()).exactOptional(),
      Payload: z.string().exactOptional(),
    }),
  )
  .output(JobDispatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameEvaluate = os
  .route({ method: 'POST', path: '/job/{jobName}/evaluate', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      EvalOptions: EvalOptionsSchema.exactOptional(),
      JobID: z.string().exactOptional(),
      Namespace: z.string().exactOptional(),
      Region: z.string().exactOptional(),
      SecretID: z.string().exactOptional(),
    }),
  )
  .output(JobRegisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameEvaluations = os
  .route({ method: 'GET', path: '/job/{jobName}/evaluations', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(EvaluationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNamePeriodicForce = os
  .route({ method: 'POST', path: '/job/{jobName}/periodic/force', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  )
  .output(PeriodicForceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNamePlan = os
  .route({ method: 'POST', path: '/job/{jobName}/plan', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      Diff: z.boolean().exactOptional(),
      Job: JobSchema.exactOptional(),
      Namespace: z.string().exactOptional(),
      PolicyOverride: z.boolean().exactOptional(),
      Region: z.string().exactOptional(),
      SecretID: z.string().exactOptional(),
    }),
  )
  .output(JobPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameRevert = os
  .route({ method: 'POST', path: '/job/{jobName}/revert', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameScale = os
  .route({ method: 'GET', path: '/job/{jobName}/scale', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(JobScaleStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameScale = os
  .route({ method: 'POST', path: '/job/{jobName}/scale', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameStable = os
  .route({ method: 'POST', path: '/job/{jobName}/stable', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      JobID: z.string().exactOptional(),
      JobVersion: z.int().min(0).max(18446744073709552000).exactOptional(),
      Namespace: z.string().exactOptional(),
      Region: z.string().exactOptional(),
      SecretID: z.string().exactOptional(),
      Stable: z.boolean().exactOptional(),
    }),
  )
  .output(JobStabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameSummary = os
  .route({ method: 'GET', path: '/job/{jobName}/summary', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(JobSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameVersions = os
  .route({ method: 'GET', path: '/job/{jobName}/versions', tags: ['Jobs'] })
  .input(
    z.object({
      jobName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
      diffs: z.stringbool().exactOptional(),
    }),
  )
  .output(JobVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
