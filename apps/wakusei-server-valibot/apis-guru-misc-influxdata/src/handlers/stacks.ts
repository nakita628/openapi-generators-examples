import { os } from '@orpc/server'
import * as v from 'valibot'
import { StackSchema } from '../components'

export const getStacks = os
  .route({
    method: 'GET',
    path: '/stacks',
    tags: ['InfluxDB Templates'],
    summary: 'List all installed InfluxDB templates',
    successDescription: 'Influx stacks found',
  })
  .input(
    v.object({ orgID: v.string(), name: v.optional(v.string()), stackID: v.optional(v.string()) }),
  )
  .output(v.partial(v.object({ stacks: v.array(StackSchema) })))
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
    v.partial(
      v.object({
        description: v.string(),
        name: v.string(),
        orgID: v.string(),
        urls: v.array(v.string()),
      }),
    ),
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
  .input(v.object({ stack_id: v.string() }))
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
  .input(v.object({ stack_id: v.string(), orgID: v.string() }))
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
    v.object({
      stack_id: v.string(),
      additionalResources: v.optional(
        v.array(
          v.object({
            kind: v.string(),
            resourceID: v.string(),
            templateMetaName: v.optional(v.string()),
          }),
        ),
      ),
      description: v.optional(v.nullable(v.string())),
      name: v.optional(v.nullable(v.string())),
      templateURLs: v.optional(v.nullable(v.array(v.string()))),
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
  .input(v.object({ stack_id: v.string() }))
  .output(StackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
