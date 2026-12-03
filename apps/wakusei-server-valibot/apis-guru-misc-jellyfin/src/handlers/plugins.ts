import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BasePluginConfigurationSchema,
  PluginInfoSchema,
  PluginSecurityInfoSchema,
  VersionSchema,
} from '../components'

export const getPlugins = os
  .route({
    method: 'GET',
    path: '/Plugins',
    tags: ['Plugins'],
    summary: 'Gets a list of currently installed plugins.',
    successDescription: 'Installed plugins returned.',
  })
  .output(v.array(PluginInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityInfo = os
  .route({
    method: 'POST',
    path: '/Plugins/SecurityInfo',
    tags: ['Plugins'],
    summary: 'Updates plugin security info.',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Plugin security info updated.',
  })
  .input(PluginSecurityInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsPluginId = os
  .route({
    method: 'DELETE',
    path: '/Plugins/{pluginId}',
    tags: ['Plugins'],
    summary: 'Uninstalls a plugin.',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Plugin uninstalled.',
  })
  .input(
    v.object({
      pluginId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Plugin id.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsPluginIdConfiguration = os
  .route({
    method: 'GET',
    path: '/Plugins/{pluginId}/Configuration',
    tags: ['Plugins'],
    summary: 'Gets plugin configuration.',
    successDescription: 'Plugin configuration returned.',
  })
  .input(
    v.object({
      pluginId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Plugin id.'),
      ),
    }),
  )
  .output(BasePluginConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsPluginIdConfiguration = os
  .route({
    method: 'POST',
    path: '/Plugins/{pluginId}/Configuration',
    tags: ['Plugins'],
    summary: 'Updates plugin configuration.',
    description: 'Accepts plugin configuration as JSON body.',
    successStatus: 204,
    successDescription: 'Plugin configuration updated.',
  })
  .input(
    v.object({
      pluginId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Plugin id.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsPluginIdManifest = os
  .route({
    method: 'POST',
    path: '/Plugins/{pluginId}/Manifest',
    tags: ['Plugins'],
    summary: "Gets a plugin's manifest.",
    successStatus: 204,
    successDescription: 'Plugin manifest returned.',
  })
  .input(
    v.object({
      pluginId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Plugin id.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsPluginIdVersion = os
  .route({
    method: 'DELETE',
    path: '/Plugins/{pluginId}/{version}',
    tags: ['Plugins'],
    summary: 'Uninstalls a plugin by version.',
    successStatus: 204,
    successDescription: 'Plugin uninstalled.',
  })
  .input(
    v.object({
      pluginId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Plugin id.'),
      ),
      version: VersionSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsPluginIdVersionDisable = os
  .route({
    method: 'POST',
    path: '/Plugins/{pluginId}/{version}/Disable',
    tags: ['Plugins'],
    summary: 'Disable a plugin.',
    successStatus: 204,
    successDescription: 'Plugin disabled.',
  })
  .input(
    v.object({
      pluginId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Plugin id.'),
      ),
      version: VersionSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsPluginIdVersionEnable = os
  .route({
    method: 'POST',
    path: '/Plugins/{pluginId}/{version}/Enable',
    tags: ['Plugins'],
    summary: 'Enables a disabled plugin.',
    successStatus: 204,
    successDescription: 'Plugin enabled.',
  })
  .input(
    v.object({
      pluginId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Plugin id.'),
      ),
      version: VersionSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsPluginIdVersionImage = os
  .route({
    method: 'GET',
    path: '/Plugins/{pluginId}/{version}/Image',
    tags: ['Plugins'],
    summary: "Gets a plugin's image.",
    successDescription: 'Plugin image returned.',
  })
  .input(
    v.object({
      pluginId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Plugin id.'),
      ),
      version: VersionSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
