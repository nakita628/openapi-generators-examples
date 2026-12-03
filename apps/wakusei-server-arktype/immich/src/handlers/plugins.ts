import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'description?': type('string'),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'name?': type('string'),
      'title?': type('string'),
      'version?': type('string'),
    }),
  )
  .output(type(PluginResponseDtoSchema).array())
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
    type({
      'description?': type('string'),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'name?': type('string'),
      'pluginName?': type('string'),
      'pluginVersion?': type('string'),
      'title?': type('string'),
      'trigger?': WorkflowTriggerSchema,
      'type?': WorkflowTypeSchema,
    }),
  )
  .output(type(PluginMethodResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsTemplates = os
  .route({
    method: 'GET',
    path: '/plugins/templates',
    tags: ['Plugins'],
    summary: 'Retrieve workflow templates',
    description: 'Retrieve workflow templates provided by installed plugins',
  })
  .output(type(PluginTemplateResponseDtoSchema).array())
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
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(PluginResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
