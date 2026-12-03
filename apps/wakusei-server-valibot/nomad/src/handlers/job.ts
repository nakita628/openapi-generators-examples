import { os } from '@orpc/server'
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

export const getJobJobName = os
  .route({ method: 'GET', path: '/job/{jobName}', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobName = os
  .route({ method: 'POST', path: '/job/{jobName}', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobJobName = os
  .route({ method: 'DELETE', path: '/job/{jobName}', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      purge: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      global: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(JobDeregisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameAllocations = os
  .route({ method: 'GET', path: '/job/{jobName}/allocations', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
      all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(AllocationListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameDeployment = os
  .route({ method: 'GET', path: '/job/{jobName}/deployment', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameDeployments = os
  .route({ method: 'GET', path: '/job/{jobName}/deployments', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
      all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(DeploymentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameDispatch = os
  .route({ method: 'POST', path: '/job/{jobName}/dispatch', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      JobID: v.optional(v.string()),
      Meta: v.optional(v.record(v.string(), v.string())),
      Payload: v.optional(v.string()),
    }),
  )
  .output(JobDispatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameEvaluate = os
  .route({ method: 'POST', path: '/job/{jobName}/evaluate', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      EvalOptions: v.optional(EvalOptionsSchema),
      JobID: v.optional(v.string()),
      Namespace: v.optional(v.string()),
      Region: v.optional(v.string()),
      SecretID: v.optional(v.string()),
    }),
  )
  .output(JobRegisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameEvaluations = os
  .route({ method: 'GET', path: '/job/{jobName}/evaluations', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(v.array(EvaluationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNamePeriodicForce = os
  .route({ method: 'POST', path: '/job/{jobName}/periodic/force', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
    }),
  )
  .output(PeriodicForceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNamePlan = os
  .route({ method: 'POST', path: '/job/{jobName}/plan', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      Diff: v.optional(v.boolean()),
      Job: v.optional(JobSchema),
      Namespace: v.optional(v.string()),
      PolicyOverride: v.optional(v.boolean()),
      Region: v.optional(v.string()),
      SecretID: v.optional(v.string()),
    }),
  )
  .output(JobPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameRevert = os
  .route({ method: 'POST', path: '/job/{jobName}/revert', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameScale = os
  .route({ method: 'GET', path: '/job/{jobName}/scale', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(JobScaleStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameScale = os
  .route({ method: 'POST', path: '/job/{jobName}/scale', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameStable = os
  .route({ method: 'POST', path: '/job/{jobName}/stable', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameSummary = os
  .route({ method: 'GET', path: '/job/{jobName}/summary', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(JobSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameVersions = os
  .route({ method: 'GET', path: '/job/{jobName}/versions', tags: ['Jobs'] })
  .input(
    v.object({
      jobName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
      diffs: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(JobVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
