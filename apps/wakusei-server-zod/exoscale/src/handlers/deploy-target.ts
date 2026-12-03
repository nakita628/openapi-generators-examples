import { os } from '@orpc/server'
import * as z from 'zod'
import { DeployTargetSchema } from '../components'

export const getDeployTarget = os
  .route({
    method: 'GET',
    path: '/deploy-target',
    tags: ['deploy-target'],
    summary: 'List Deploy Targets',
    successDescription: '200',
  })
  .output(z.object({ 'deploy-targets': z.array(DeployTargetSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeployTargetId = os
  .route({
    method: 'GET',
    path: '/deploy-target/{id}',
    tags: ['deploy-target'],
    summary: 'Retrieve Deploy Target details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(DeployTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
