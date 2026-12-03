import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AllocationListStubSchema,
  DeploymentSchema,
  DeploymentUpdateResponseSchema,
} from '../components'

export const getDeploymentDeploymentID = os
  .route({ method: 'GET', path: '/deployment/{deploymentID}', tags: ['Deployments'] })
  .input(
    z.object({
      deploymentID: z.string(),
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

export const postDeploymentAllocationHealthDeploymentID = os
  .route({
    method: 'POST',
    path: '/deployment/allocation-health/{deploymentID}',
    tags: ['Deployments'],
  })
  .input(
    z.object({
      deploymentID: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      DeploymentID: z.string().exactOptional(),
      HealthyAllocationIDs: z.array(z.string()).exactOptional(),
      Namespace: z.string().exactOptional(),
      Region: z.string().exactOptional(),
      SecretID: z.string().exactOptional(),
      UnhealthyAllocationIDs: z.array(z.string()).exactOptional(),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentAllocationsDeploymentID = os
  .route({ method: 'GET', path: '/deployment/allocations/{deploymentID}', tags: ['Deployments'] })
  .input(
    z.object({
      deploymentID: z.string(),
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
  .output(z.array(AllocationListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentFailDeploymentID = os
  .route({ method: 'POST', path: '/deployment/fail/{deploymentID}', tags: ['Deployments'] })
  .input(
    z.object({
      deploymentID: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentPauseDeploymentID = os
  .route({ method: 'POST', path: '/deployment/pause/{deploymentID}', tags: ['Deployments'] })
  .input(
    z.object({
      deploymentID: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      DeploymentID: z.string().exactOptional(),
      Namespace: z.string().exactOptional(),
      Pause: z.boolean().exactOptional(),
      Region: z.string().exactOptional(),
      SecretID: z.string().exactOptional(),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentPromoteDeploymentID = os
  .route({ method: 'POST', path: '/deployment/promote/{deploymentID}', tags: ['Deployments'] })
  .input(
    z.object({
      deploymentID: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      All: z.boolean().exactOptional(),
      DeploymentID: z.string().exactOptional(),
      Groups: z.array(z.string()).exactOptional(),
      Namespace: z.string().exactOptional(),
      Region: z.string().exactOptional(),
      SecretID: z.string().exactOptional(),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentUnblockDeploymentID = os
  .route({ method: 'POST', path: '/deployment/unblock/{deploymentID}', tags: ['Deployments'] })
  .input(
    z.object({
      deploymentID: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      DeploymentID: z.string().exactOptional(),
      Namespace: z.string().exactOptional(),
      Region: z.string().exactOptional(),
      SecretID: z.string().exactOptional(),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
