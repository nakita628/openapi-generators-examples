import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      description: v.optional(v.string()),
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
      title: v.optional(v.string()),
      version: v.optional(v.string()),
    }),
  )
  .output(v.array(PluginResponseDtoSchema))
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
    v.object({
      description: v.optional(v.string()),
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
      pluginName: v.optional(v.string()),
      pluginVersion: v.optional(v.string()),
      title: v.optional(v.string()),
      trigger: v.optional(WorkflowTriggerSchema),
      type: v.optional(WorkflowTypeSchema),
    }),
  )
  .output(v.array(PluginMethodResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsTemplates = os
  .route({
    method: 'GET',
    path: '/plugins/templates',
    tags: ['Plugins'],
    summary: 'Retrieve workflow templates',
    description: 'Retrieve workflow templates provided by installed plugins',
  })
  .output(v.array(PluginTemplateResponseDtoSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  )
  .output(PluginResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
