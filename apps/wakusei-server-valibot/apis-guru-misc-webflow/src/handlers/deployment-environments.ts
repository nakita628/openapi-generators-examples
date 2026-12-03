import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeploymentEnvironmentSchema, DeploymentEnvironmentsSchema } from '../components'

export const getDeploymentEnvironments = os
  .route({ method: 'GET', path: '/deploymentEnvironments', successDescription: '200 response' })
  .input(
    v.object({
      owner: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(v.string()),
    }),
  )
  .output(DeploymentEnvironmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentEnvironmentsDeploymentEnvironmentId = os
  .route({
    method: 'GET',
    path: '/deploymentEnvironments/{deploymentEnvironmentId}',
    successDescription: '200 response',
  })
  .input(v.object({ deploymentEnvironmentId: v.string() }))
  .output(DeploymentEnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
