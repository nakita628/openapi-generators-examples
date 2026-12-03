import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeployKeySchema } from '../components'

export const getDeployKeys = os
  .route({ method: 'GET', path: '/deploy_keys', tags: ['deployKey'], summary: 'List deploy keys' })
  .output(v.array(DeployKeySchema))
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
  .input(v.object({ key_id: v.string() }))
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
  .input(v.object({ key_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
