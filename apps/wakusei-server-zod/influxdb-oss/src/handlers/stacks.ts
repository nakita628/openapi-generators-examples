import { os } from '@orpc/server'
import * as z from 'zod'
import { StackSchema } from '../components'

export const getStacks = os
  .route({
    method: 'GET',
    path: '/stacks',
    tags: ['Templates'],
    summary: 'List installed stacks',
    description:
      'Lists installed InfluxDB stacks.\n\nTo limit stacks in the response, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all installed stacks\nfor the organization.\n\n#### Related guides\n\n- [View InfluxDB stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/).\n',
    successDescription: 'Success. The response body contains the list of stacks.',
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
    tags: ['Templates'],
    summary: 'Create a stack',
    description:
      'Creates or initializes a stack.\n\nUse this endpoint to _manually_ initialize a new stack with the following\noptional information:\n\n  - Stack name\n  - Stack description\n  - URLs for template manifest files\n\nTo automatically create a stack when applying templates,\nuse the [/api/v2/templates/apply endpoint](#operation/ApplyTemplate).\n\n#### Required permissions\n\n- `write` permission for the organization\n\n#### Related guides\n\n- [Initialize an InfluxDB stack](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/init/).\n- [Use InfluxDB templates](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#apply-templates-to-an-influxdb-instance).\n',
    successStatus: 201,
    successDescription: 'Success. Returns the newly created stack.',
  })
  .input(
    z.object({
      orgID: z.string().exactOptional(),
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      urls: z.array(z.string()).exactOptional(),
    }),
  )
  .output(StackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStacksStackId = os
  .route({
    method: 'GET',
    path: '/stacks/{stack_id}',
    tags: ['Templates'],
    summary: 'Retrieve a stack',
    successDescription: 'Returns the stack.',
  })
  .input(z.object({ stack_id: z.string() }))
  .output(StackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStacksStackId = os
  .route({
    method: 'DELETE',
    path: '/stacks/{stack_id}',
    tags: ['Templates'],
    summary: 'Delete a stack and associated resources',
    successStatus: 204,
    successDescription: 'The stack and its associated resources were deleted.',
  })
  .input(z.object({ stack_id: z.string(), orgID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStacksStackId = os
  .route({
    method: 'PATCH',
    path: '/stacks/{stack_id}',
    tags: ['Templates'],
    summary: 'Update a stack',
    successDescription: 'Returns the updated stack.',
  })
  .input(
    z.object({
      stack_id: z.string(),
      name: z.string().nullable().exactOptional(),
      description: z.string().nullable().exactOptional(),
      templateURLs: z.array(z.string()).nullable().exactOptional(),
      additionalResources: z
        .array(
          z.object({
            resourceID: z.string(),
            kind: z.string(),
            templateMetaName: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .output(StackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksStackIdUninstall = os
  .route({
    method: 'POST',
    path: '/stacks/{stack_id}/uninstall',
    tags: ['Templates'],
    summary: 'Uninstall a stack',
    successDescription: 'Returns the uninstalled stack.',
  })
  .input(z.object({ stack_id: z.string() }))
  .output(StackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
