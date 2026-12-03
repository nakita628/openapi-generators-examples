import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeployTargetSchema } from '../components'

export const getDeployTarget = os
  .route({
    method: 'GET',
    path: '/deploy-target',
    tags: ['deploy-target'],
    summary: 'List Deploy Targets',
    successDescription: '200',
  })
  .output(type({ 'deploy-targets?': type(DeployTargetSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeployTargetId = os
  .route({
    method: 'GET',
    path: '/deploy-target/{id}',
    tags: ['deploy-target'],
    summary: 'Retrieve Deploy Target details',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
  .output(DeployTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
