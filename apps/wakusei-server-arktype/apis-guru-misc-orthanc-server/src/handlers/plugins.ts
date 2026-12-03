import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPlugins = os
  .route({
    method: 'GET',
    path: '/plugins',
    tags: ['System'],
    summary: 'List plugins',
    description: 'List all the installed plugins',
  })
  .output(
    type('unknown').describe('JSON array containing the identifiers of the installed plugins'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsExplorerJs = os
  .route({
    method: 'GET',
    path: '/plugins/explorer.js',
    tags: ['System'],
    summary: 'JavaScript extensions to Orthanc Explorer',
    description:
      'Get the JavaScript extensions that are installed by all the plugins using the `OrthancPluginExtendOrthancExplorer()` function of the plugin SDK. This route is for internal use of Orthanc Explorer.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsId = os
  .route({
    method: 'GET',
    path: '/plugins/{id}',
    tags: ['System'],
    summary: 'Get plugin',
    description: 'Get system information about the plugin whose identifier is provided in the URL',
  })
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('JSON object containing information about the plugin'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
