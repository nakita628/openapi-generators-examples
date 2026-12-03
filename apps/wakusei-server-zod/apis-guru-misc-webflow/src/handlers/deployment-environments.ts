import { os } from '@orpc/server'
import * as z from 'zod'
import { DeploymentEnvironmentSchema, DeploymentEnvironmentsSchema } from '../components'

export const getDeploymentEnvironments = os
  .route({ method: 'GET', path: '/deploymentEnvironments', successDescription: '200 response' })
  .input(
    z.object({
      owner: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z.string().exactOptional(),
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
  .input(z.object({ deploymentEnvironmentId: z.string() }))
  .output(DeploymentEnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
