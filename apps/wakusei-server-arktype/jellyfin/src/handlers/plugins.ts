import { os } from '@orpc/server'
import { type } from 'arktype'
import { BasePluginConfigurationSchema, PluginInfoSchema } from '../components'

export const getPlugins = os
  .route({
    method: 'GET',
    path: '/Plugins',
    tags: ['Plugin'],
    summary: 'Gets a list of currently installed plugins.',
    successDescription: 'Installed plugins returned.',
  })
  .output(type(PluginInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsPluginId = os
  .route({
    method: 'DELETE',
    path: '/Plugins/{pluginId}',
    tags: ['Plugin'],
    summary: 'Uninstalls a plugin.',
    successStatus: 204,
    successDescription: 'Plugin uninstalled.',
  })
  .input(type({ pluginId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsPluginIdVersion = os
  .route({
    method: 'DELETE',
    path: '/Plugins/{pluginId}/{version}',
    tags: ['Plugin'],
    summary: 'Uninstalls a plugin by version.',
    successStatus: 204,
    successDescription: 'Plugin uninstalled.',
  })
  .input(type({ pluginId: type('string.uuid'), version: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsPluginIdVersionDisable = os
  .route({
    method: 'POST',
    path: '/Plugins/{pluginId}/{version}/Disable',
    tags: ['Plugin'],
    summary: 'Disable a plugin.',
    successStatus: 204,
    successDescription: 'Plugin disabled.',
  })
  .input(type({ pluginId: type('string.uuid'), version: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsPluginIdVersionEnable = os
  .route({
    method: 'POST',
    path: '/Plugins/{pluginId}/{version}/Enable',
    tags: ['Plugin'],
    summary: 'Enables a disabled plugin.',
    successStatus: 204,
    successDescription: 'Plugin enabled.',
  })
  .input(type({ pluginId: type('string.uuid'), version: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsPluginIdVersionImage = os
  .route({
    method: 'GET',
    path: '/Plugins/{pluginId}/{version}/Image',
    tags: ['Plugin'],
    summary: "Gets a plugin's image.",
    successDescription: 'Plugin image returned.',
  })
  .input(type({ pluginId: type('string.uuid'), version: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsPluginIdConfiguration = os
  .route({
    method: 'GET',
    path: '/Plugins/{pluginId}/Configuration',
    tags: ['Plugin'],
    summary: 'Gets plugin configuration.',
    successDescription: 'Plugin configuration returned.',
  })
  .input(type({ pluginId: type('string.uuid') }))
  .output(BasePluginConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsPluginIdConfiguration = os
  .route({
    method: 'POST',
    path: '/Plugins/{pluginId}/Configuration',
    tags: ['Plugin'],
    summary: 'Updates plugin configuration.',
    description: 'Accepts plugin configuration as JSON body.',
    successStatus: 204,
    successDescription: 'Plugin configuration updated.',
  })
  .input(type({ pluginId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsPluginIdManifest = os
  .route({
    method: 'POST',
    path: '/Plugins/{pluginId}/Manifest',
    tags: ['Plugin'],
    summary: "Gets a plugin's manifest.",
    successStatus: 204,
    successDescription: 'Plugin manifest returned.',
  })
  .input(type({ pluginId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
