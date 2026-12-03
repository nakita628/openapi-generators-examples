import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AllocationListStubSchema,
  DeploymentSchema,
  DeploymentUpdateResponseSchema,
} from '../components'

export const getDeploymentDeploymentID = os
  .route({ method: 'GET', path: '/deployment/{deploymentID}', tags: ['Deployments'] })
  .input(
    v.object({
      deploymentID: v.string(),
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

export const postDeploymentAllocationHealthDeploymentID = os
  .route({
    method: 'POST',
    path: '/deployment/allocation-health/{deploymentID}',
    tags: ['Deployments'],
  })
  .input(
    v.object({
      deploymentID: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      DeploymentID: v.optional(v.string()),
      HealthyAllocationIDs: v.optional(v.array(v.string())),
      Namespace: v.optional(v.string()),
      Region: v.optional(v.string()),
      SecretID: v.optional(v.string()),
      UnhealthyAllocationIDs: v.optional(v.array(v.string())),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentAllocationsDeploymentID = os
  .route({ method: 'GET', path: '/deployment/allocations/{deploymentID}', tags: ['Deployments'] })
  .input(
    v.object({
      deploymentID: v.string(),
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
  .output(v.array(AllocationListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentFailDeploymentID = os
  .route({ method: 'POST', path: '/deployment/fail/{deploymentID}', tags: ['Deployments'] })
  .input(
    v.object({
      deploymentID: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentPauseDeploymentID = os
  .route({ method: 'POST', path: '/deployment/pause/{deploymentID}', tags: ['Deployments'] })
  .input(
    v.object({
      deploymentID: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      DeploymentID: v.optional(v.string()),
      Namespace: v.optional(v.string()),
      Pause: v.optional(v.boolean()),
      Region: v.optional(v.string()),
      SecretID: v.optional(v.string()),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentPromoteDeploymentID = os
  .route({ method: 'POST', path: '/deployment/promote/{deploymentID}', tags: ['Deployments'] })
  .input(
    v.object({
      deploymentID: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      All: v.optional(v.boolean()),
      DeploymentID: v.optional(v.string()),
      Groups: v.optional(v.array(v.string())),
      Namespace: v.optional(v.string()),
      Region: v.optional(v.string()),
      SecretID: v.optional(v.string()),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentUnblockDeploymentID = os
  .route({ method: 'POST', path: '/deployment/unblock/{deploymentID}', tags: ['Deployments'] })
  .input(
    v.object({
      deploymentID: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      DeploymentID: v.optional(v.string()),
      Namespace: v.optional(v.string()),
      Region: v.optional(v.string()),
      SecretID: v.optional(v.string()),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
