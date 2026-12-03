import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeploymentEnvironmentSchema, DeploymentEnvironmentsSchema } from '../components'

export const getDeploymentEnvironments = os
  .route({ method: 'GET', path: '/deploymentEnvironments', successDescription: '200 response' })
  .input(
    type({ 'owner?': type('string'), 'nextToken?': type('string'), 'maxResults?': type('string') }),
  )
  .output(DeploymentEnvironmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeploymentEnvironmentsDeploymentEnvironmentId = os
  .route({
    method: 'GET',
    path: '/deploymentEnvironments/{deploymentEnvironmentId}',
    successDescription: '200 response',
  })
  .input(type({ deploymentEnvironmentId: type('string') }))
  .output(DeploymentEnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
