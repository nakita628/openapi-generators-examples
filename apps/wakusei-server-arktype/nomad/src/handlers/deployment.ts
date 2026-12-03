import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AllocationListStubSchema,
  DeploymentSchema,
  DeploymentUpdateResponseSchema,
} from '../components'

export const getDeploymentDeploymentID = os
  .route({ method: 'GET', path: '/deployment/{deploymentID}', tags: ['Deployments'] })
  .input(
    type({
      deploymentID: type('string'),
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

export const postDeploymentAllocationHealthDeploymentID = os
  .route({
    method: 'POST',
    path: '/deployment/allocation-health/{deploymentID}',
    tags: ['Deployments'],
  })
  .input(
    type({
      deploymentID: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'DeploymentID?': type('string'),
      'HealthyAllocationIDs?': type('string[]'),
      'Namespace?': type('string'),
      'Region?': type('string'),
      'SecretID?': type('string'),
      'UnhealthyAllocationIDs?': type('string[]'),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentAllocationsDeploymentID = os
  .route({ method: 'GET', path: '/deployment/allocations/{deploymentID}', tags: ['Deployments'] })
  .input(
    type({
      deploymentID: type('string'),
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
  .output(type(AllocationListStubSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentFailDeploymentID = os
  .route({ method: 'POST', path: '/deployment/fail/{deploymentID}', tags: ['Deployments'] })
  .input(
    type({
      deploymentID: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentPauseDeploymentID = os
  .route({ method: 'POST', path: '/deployment/pause/{deploymentID}', tags: ['Deployments'] })
  .input(
    type({
      deploymentID: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'DeploymentID?': type('string'),
      'Namespace?': type('string'),
      'Pause?': type('boolean'),
      'Region?': type('string'),
      'SecretID?': type('string'),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentPromoteDeploymentID = os
  .route({ method: 'POST', path: '/deployment/promote/{deploymentID}', tags: ['Deployments'] })
  .input(
    type({
      deploymentID: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'All?': type('boolean'),
      'DeploymentID?': type('string'),
      'Groups?': type('string[]'),
      'Namespace?': type('string'),
      'Region?': type('string'),
      'SecretID?': type('string'),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeploymentUnblockDeploymentID = os
  .route({ method: 'POST', path: '/deployment/unblock/{deploymentID}', tags: ['Deployments'] })
  .input(
    type({
      deploymentID: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'DeploymentID?': type('string'),
      'Namespace?': type('string'),
      'Region?': type('string'),
      'SecretID?': type('string'),
    }),
  )
  .output(DeploymentUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
