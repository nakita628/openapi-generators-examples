import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      orgID: z.string(),
      name: z.string().exactOptional(),
      stackID: z.string().exactOptional(),
    }),
  )
  .output(z.object({ stacks: z.array(StackSchema).exactOptional() }))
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
    z.object({
      description: z.string().exactOptional(),
      name: z.string().exactOptional(),
      orgID: z.string().exactOptional(),
      urls: z.array(z.string()).exactOptional(),
    }),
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
  .input(z.object({ stack_id: z.string() }))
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
  .input(z.object({ stack_id: z.string(), orgID: z.string() }))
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
    z.object({
      stack_id: z.string(),
      additionalResources: z
        .array(
          z.object({
            kind: z.string(),
            resourceID: z.string(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      description: z.string().nullable().exactOptional(),
      name: z.string().nullable().exactOptional(),
      templateURLs: z.array(z.string()).nullable().exactOptional(),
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
  .input(z.object({ stack_id: z.string() }))
  .output(StackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
