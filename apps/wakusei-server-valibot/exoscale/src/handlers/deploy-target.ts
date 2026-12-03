import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeployTargetSchema } from '../components'

export const getDeployTarget = os
  .route({
    method: 'GET',
    path: '/deploy-target',
    tags: ['deploy-target'],
    summary: 'List Deploy Targets',
    successDescription: '200',
  })
  .output(v.partial(v.object({ 'deploy-targets': v.array(DeployTargetSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeployTargetId = os
  .route({
    method: 'GET',
    path: '/deploy-target/{id}',
    tags: ['deploy-target'],
    summary: 'Retrieve Deploy Target details',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DeployTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
