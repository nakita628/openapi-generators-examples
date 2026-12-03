import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobName = os
  .route({ method: 'POST', path: '/job/{jobName}', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'EnforceIndex?': type('boolean'),
      'EvalPriority?': type('number.integer'),
      'Job?': JobSchema,
      'JobModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Namespace?': type('string'),
      'PolicyOverride?': type('boolean'),
      'PreserveCounts?': type('boolean'),
      'Region?': type('string'),
      'SecretID?': type('string'),
    }),
  )
  .output(JobRegisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobJobName = os
  .route({ method: 'DELETE', path: '/job/{jobName}', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'purge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'global?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(JobDeregisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameAllocations = os
  .route({ method: 'GET', path: '/job/{jobName}/allocations', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(AllocationListStubSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameDeployment = os
  .route({ method: 'GET', path: '/job/{jobName}/deployment', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameDeployments = os
  .route({ method: 'GET', path: '/job/{jobName}/deployments', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
      'all?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(DeploymentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameDispatch = os
  .route({ method: 'POST', path: '/job/{jobName}/dispatch', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'JobID?': type('string'),
      'Meta?': type({ '[string]': 'string' }),
      'Payload?': type('string'),
    }),
  )
  .output(JobDispatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameEvaluate = os
  .route({ method: 'POST', path: '/job/{jobName}/evaluate', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'EvalOptions?': EvalOptionsSchema,
      'JobID?': type('string'),
      'Namespace?': type('string'),
      'Region?': type('string'),
      'SecretID?': type('string'),
    }),
  )
  .output(JobRegisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameEvaluations = os
  .route({ method: 'GET', path: '/job/{jobName}/evaluations', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(type(EvaluationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNamePeriodicForce = os
  .route({ method: 'POST', path: '/job/{jobName}/periodic/force', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
    }),
  )
  .output(PeriodicForceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNamePlan = os
  .route({ method: 'POST', path: '/job/{jobName}/plan', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'Diff?': type('boolean'),
      'Job?': JobSchema,
      'Namespace?': type('string'),
      'PolicyOverride?': type('boolean'),
      'Region?': type('string'),
      'SecretID?': type('string'),
    }),
  )
  .output(JobPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameRevert = os
  .route({ method: 'POST', path: '/job/{jobName}/revert', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'ConsulToken?': type('string'),
      'EnforcePriorVersion?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'JobID?': type('string'),
      'JobVersion?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Namespace?': type('string'),
      'Region?': type('string'),
      'SecretID?': type('string'),
      'VaultToken?': type('string'),
    }),
  )
  .output(JobRegisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameScale = os
  .route({ method: 'GET', path: '/job/{jobName}/scale', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(JobScaleStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameScale = os
  .route({ method: 'POST', path: '/job/{jobName}/scale', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'Count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Error?': type('boolean'),
      'Message?': type('string'),
      'Meta?': type({ '[string]': 'unknown' }),
      'Namespace?': type('string'),
      'PolicyOverride?': type('boolean'),
      'Region?': type('string'),
      'SecretID?': type('string'),
      'Target?': type({ '[string]': 'string' }),
    }),
  )
  .output(JobRegisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobJobNameStable = os
  .route({ method: 'POST', path: '/job/{jobName}/stable', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'JobID?': type('string'),
      'JobVersion?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Namespace?': type('string'),
      'Region?': type('string'),
      'SecretID?': type('string'),
      'Stable?': type('boolean'),
    }),
  )
  .output(JobStabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameSummary = os
  .route({ method: 'GET', path: '/job/{jobName}/summary', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(JobSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobNameVersions = os
  .route({ method: 'GET', path: '/job/{jobName}/versions', tags: ['Jobs'] })
  .input(
    type({
      jobName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
      'diffs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(JobVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
