import { os } from '@orpc/server'
import * as z from 'zod'
import { DeployKeySchema } from '../components'

export const getDeployKeys = os
  .route({ method: 'GET', path: '/deploy_keys', tags: ['deployKey'], summary: 'List deploy keys' })
  .output(z.array(DeployKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeployKeys = os
  .route({
    method: 'POST',
    path: '/deploy_keys',
    tags: ['deployKey'],
    summary: 'Create a deploy key',
    successStatus: 201,
  })
  .output(DeployKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeployKeysKeyId = os
  .route({
    method: 'GET',
    path: '/deploy_keys/{key_id}',
    tags: ['deployKey'],
    summary: 'Get a deploy key',
  })
  .input(z.object({ key_id: z.string() }))
  .output(DeployKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeployKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/deploy_keys/{key_id}',
    tags: ['deployKey'],
    summary: 'Delete a deploy key',
    successStatus: 204,
    successDescription: 'Not Content',
  })
  .input(z.object({ key_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
