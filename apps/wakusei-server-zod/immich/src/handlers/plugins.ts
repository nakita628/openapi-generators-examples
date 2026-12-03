import { os } from '@orpc/server'
import * as z from 'zod'
import {
  PluginMethodResponseDtoSchema,
  PluginResponseDtoSchema,
  PluginTemplateResponseDtoSchema,
  WorkflowTriggerSchema,
  WorkflowTypeSchema,
} from '../components'

export const getPlugins = os
  .route({
    method: 'GET',
    path: '/plugins',
    tags: ['Plugins'],
    summary: 'List all plugins',
    description: 'Retrieve a list of plugins available to the authenticated user.',
  })
  .input(
    z.object({
      description: z.string().exactOptional(),
      enabled: z.stringbool().exactOptional(),
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      title: z.string().exactOptional(),
      version: z.string().exactOptional(),
    }),
  )
  .output(z.array(PluginResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMethods = os
  .route({
    method: 'GET',
    path: '/plugins/methods',
    tags: ['Plugins'],
    summary: 'Retrieve plugin methods',
    description: 'Retrieve a list of plugin methods',
  })
  .input(
    z.object({
      description: z.string().exactOptional(),
      enabled: z.stringbool().exactOptional(),
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      pluginName: z.string().exactOptional(),
      pluginVersion: z.string().exactOptional(),
      title: z.string().exactOptional(),
      trigger: WorkflowTriggerSchema.exactOptional(),
      type: WorkflowTypeSchema.exactOptional(),
    }),
  )
  .output(z.array(PluginMethodResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsTemplates = os
  .route({
    method: 'GET',
    path: '/plugins/templates',
    tags: ['Plugins'],
    summary: 'Retrieve workflow templates',
    description: 'Retrieve workflow templates provided by installed plugins',
  })
  .output(z.array(PluginTemplateResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsId = os
  .route({
    method: 'GET',
    path: '/plugins/{id}',
    tags: ['Plugins'],
    summary: 'Retrieve a plugin',
    description: 'Retrieve information about a specific plugin by its ID.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .output(PluginResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
