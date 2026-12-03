import { os } from '@orpc/server'
import { type } from 'arktype'
import { StackSchema } from '../components'

export const getStacks = os
  .route({
    method: 'GET',
    path: '/stacks',
    tags: ['InfluxDB Templates'],
    summary: 'List all installed InfluxDB templates',
    successDescription: 'Influx stacks found',
  })
  .input(type({ orgID: type('string'), 'name?': type('string'), 'stackID?': type('string') }))
  .output(type({ 'stacks?': type(StackSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacks = os
  .route({
    method: 'POST',
    path: '/stacks',
    tags: ['InfluxDB Templates'],
    summary: 'Create a new stack',
    successStatus: 201,
    successDescription: 'InfluxDB Stack created',
  })
  .input(
    type({ 'description?': 'string', 'name?': 'string', 'orgID?': 'string', 'urls?': 'string[]' }),
  )
  .output(StackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStacksStackId = os
  .route({
    method: 'GET',
    path: '/stacks/{stack_id}',
    tags: ['InfluxDB Templates'],
    summary: 'Retrieve a stack',
    successDescription: 'The InfluxDB stack',
  })
  .input(type({ stack_id: type('string') }))
  .output(StackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStacksStackId = os
  .route({
    method: 'DELETE',
    path: '/stacks/{stack_id}',
    tags: ['InfluxDB Templates'],
    summary: 'Delete a stack and associated resources',
    successStatus: 204,
    successDescription: 'The stack and its associated resources are deleted',
  })
  .input(type({ stack_id: type('string'), orgID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStacksStackId = os
  .route({
    method: 'PATCH',
    path: '/stacks/{stack_id}',
    tags: ['InfluxDB Templates'],
    summary: 'Update an InfluxDB Stack',
    successDescription: 'Influx stack updated',
  })
  .input(
    type({
      stack_id: type('string'),
      'additionalResources?': type(
        type({ kind: 'string', resourceID: 'string', 'templateMetaName?': 'string' }),
      ).array(),
      'description?': type('string | null'),
      'name?': type('string | null'),
      'templateURLs?': type('string[] | null'),
    }),
  )
  .output(StackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksStackIdUninstall = os
  .route({
    method: 'POST',
    path: '/stacks/{stack_id}/uninstall',
    tags: ['InfluxDB Templates'],
    summary: 'Uninstall an InfluxDB Stack',
    successDescription: 'Influx stack uninstalled',
  })
  .input(type({ stack_id: type('string') }))
  .output(StackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
