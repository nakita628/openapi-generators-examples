import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ExAppConfigSchema,
  ExAppConfigValueSchema,
  ExAppPreferenceSchema,
  FileActionSchema,
  InitialStateSchema,
  NotificationSchema,
  OCSMetaSchema,
  OccCommandSchema,
  ScriptSchema,
  StyleSchema,
  TalkBotSchema,
  TaskProcessingProviderSchema,
  TopMenuSchema,
} from '../components'

export const postOcsV2PhpAppsAppApiApiV1Log = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/log',
    tags: ['ocs_api'],
    summary: 'Log a message to the Nextcloud log on behalf of an ExApp',
    successDescription: 'Message logged successfully',
  })
  .input(
    v.object({
      level: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)'),
      ),
      message: v.pipe(v.string(), v.description('Message to log')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1Users = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/users',
    tags: ['ocs_api'],
    summary: 'Get a list of all Nextcloud user IDs',
    successDescription: 'Users list returned',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsAppApiAppsStatusAppId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/app_api/apps/status/{appId}',
    tags: ['ocs_api'],
    summary: 'Update the initialization progress of an ExApp by its appid',
    deprecated: true,
    successDescription: 'Initialization progress updated',
  })
  .input(
    v.object({
      appId: v.string(),
      progress: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Initialization progress in percent (0-100)'),
      ),
      error: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description('Error message in case the initialization failed'),
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsAppApiExAppStatus = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/app_api/ex-app/status',
    tags: ['ocs_api'],
    summary: 'Update the initialization progress of the calling ExApp',
    successDescription: 'Initialization progress updated',
  })
  .input(
    v.object({
      progress: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Initialization progress in percent (0-100)'),
      ),
      error: v.pipe(
        v.optional(v.string(), ''),
        v.description('Error message in case the initialization failed'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiExAppState = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/ex-app/state',
    tags: ['ocs_api'],
    summary: 'Get the enabled state of the calling ExApp (0 for disabled, 1 for enabled)',
    description: 'Note: This endpoint is accessible even if the ExApp itself is disabled.',
    successDescription: 'Enabled state returned',
  })
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsolute = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/info/nextcloud_url/absolute',
    tags: ['ocs_api'],
    summary: 'Build an absolute URL from a Nextcloud-relative URL',
    successDescription: 'Absolute URL returned',
  })
  .input(v.object({ url: v.string() }))
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ absolute_url: v.string() }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1ExAppConfig = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/ex-app/config',
    tags: ['app_config'],
    summary: 'Set a configuration value for the calling ExApp',
    successDescription: 'Config value set',
  })
  .input(
    v.object({
      configKey: v.pipe(v.string(), v.description('Configuration key')),
      configValue: v.pipe(v.object({}), v.description('Configuration value')),
      sensitive: v.pipe(
        v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          null,
        ),
        v.description(
          'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ExAppConfigSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1ExAppConfig = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ex-app/config',
    tags: ['app_config'],
    summary: 'Delete configuration values of the calling ExApp',
    successDescription: 'Number of deleted config values returned',
  })
  .input(
    v.object({
      'configKeys[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1ExAppConfigGetValues = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/ex-app/config/get-values',
    tags: ['app_config'],
    summary: 'Get configuration values of the calling ExApp',
    successDescription: 'Config values returned',
  })
  .input(
    v.object({
      configKeys: v.pipe(v.array(v.string()), v.description('Configuration keys to retrieve')),
    }),
  )
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ExAppConfigValueSchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1ExAppPreference = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference',
    tags: ['preferences'],
    summary: 'Set a preference value for the current user and the calling ExApp',
    successDescription: 'Preference value set',
  })
  .input(
    v.object({
      configKey: v.pipe(v.string(), v.description('Preference key')),
      configValue: v.pipe(v.object({}), v.description('Preference value')),
      sensitive: v.pipe(
        v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          null,
        ),
        v.description(
          'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1ExAppPreference = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference',
    tags: ['preferences'],
    summary: 'Delete preference values of the current user for the calling ExApp',
    successDescription: 'Number of deleted preference values returned',
  })
  .input(
    v.object({
      'configKeys[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValues = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference/get-values',
    tags: ['preferences'],
    summary: 'Get preference values of the current user for the calling ExApp',
    successDescription: 'Preference values returned',
  })
  .input(
    v.object({
      configKeys: v.pipe(v.array(v.string()), v.description('Preference keys to retrieve')),
    }),
  )
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ExAppConfigValueSchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1Notification = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/notification',
    tags: ['notifications'],
    summary: 'Send a notification to a user on behalf of the calling ExApp',
    successDescription: 'Notification sent',
  })
  .input(
    v.object({
      params: v.pipe(v.record(v.string(), v.object({})), v.description('Notification parameters')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: NotificationSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1OccCommand = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    tags: ['occ_command'],
    summary: 'Get an occ command of the calling ExApp',
    successDescription: 'Command returned',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: OccCommandSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1OccCommand = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    tags: ['occ_command'],
    summary: 'Register an occ command for the calling ExApp',
    successDescription: 'Command registered',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the command')),
      description: v.pipe(v.string(), v.description('Description of the command')),
      execute_handler: v.pipe(
        v.string(),
        v.description('Handler route called when the command is executed'),
      ),
      hidden: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        v.description('Whether the command is hidden from the command list (1) or not (0)'),
      ),
      arguments: v.pipe(
        v.optional(v.array(v.object({})), []),
        v.description('Command argument definitions'),
      ),
      options: v.pipe(
        v.optional(v.array(v.object({})), []),
        v.description('Command option definitions'),
      ),
      usages: v.pipe(
        v.optional(v.array(v.object({})), []),
        v.description('Example usages of the command'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1OccCommand = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    tags: ['occ_command'],
    summary: 'Unregister an occ command of the calling ExApp',
    successDescription: 'Command unregistered',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1TalkBot = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/talk_bot',
    tags: ['talk_bot'],
    summary: 'Register a Talk bot for the calling ExApp',
    successDescription: 'Talk bot registered',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('Bot display name')),
      route: v.pipe(v.string(), v.description('ExApp route that receives bot messages')),
      description: v.pipe(v.string(), v.description('Description of the bot')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TalkBotSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1TalkBot = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/talk_bot',
    tags: ['talk_bot'],
    summary: 'Unregister a Talk bot of the calling ExApp',
    successDescription: 'Talk bot unregistered',
  })
  .input(v.object({ route: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRoute = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/talk_proxy/{appId}/{route}',
    tags: ['talk_bot'],
    summary: 'Proxy a Talk chat message to the bot of a registered ExApp',
    successDescription: 'Message proxied to the ExApp bot',
  })
  .input(v.object({ appId: v.string(), route: v.pipe(v.string(), v.regex(/^.+$/)) }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    tags: ['ocs_ui'],
    summary: 'Get a files action menu entry of the calling ExApp',
    successDescription: 'File action menu entry returned',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: FileActionSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    tags: ['ocs_ui'],
    summary: 'Register a files action menu entry for the calling ExApp',
    deprecated: true,
    successDescription: 'File action menu entry registered',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('Unique name of the action')),
      displayName: v.pipe(v.string(), v.description('Human-readable display name')),
      actionHandler: v.pipe(
        v.string(),
        v.description('Handler route called when the action is triggered'),
      ),
      icon: v.pipe(v.optional(v.string(), ''), v.description('Icon to display next to the action')),
      mime: v.pipe(v.optional(v.string(), 'file'), v.description('Mimetype the action applies to')),
      permissions: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          31n,
        ),
        v.description('Required permissions on the file'),
      ),
      order: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        v.description('Ordering of the action in the menu'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    tags: ['ocs_ui'],
    summary: 'Unregister a files action menu entry of the calling ExApp',
    successDescription: 'File action menu entry unregistered',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV2UiFilesActionsMenu = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v2/ui/files-actions-menu',
    tags: ['ocs_ui'],
    summary: 'Register a files action menu entry (v2) for the calling ExApp',
    successDescription: 'File action menu entry registered',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('Unique name of the action')),
      displayName: v.pipe(v.string(), v.description('Human-readable display name')),
      actionHandler: v.pipe(
        v.string(),
        v.description('Handler route called when the action is triggered'),
      ),
      icon: v.pipe(v.optional(v.string(), ''), v.description('Icon to display next to the action')),
      mime: v.pipe(v.optional(v.string(), 'file'), v.description('Mimetype the action applies to')),
      permissions: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          31n,
        ),
        v.description('Required permissions on the file'),
      ),
      order: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        v.description('Ordering of the action in the menu'),
      ),
      defaultAction: v.pipe(
        v.optional(v.string(), ''),
        v.description("Whether this is the default action: one of '', 'default' or 'hidden'"),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiTopMenu = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    tags: ['ocs_ui'],
    summary: 'Get a top menu entry of the calling ExApp',
    successDescription: 'Top menu entry returned',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TopMenuSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1UiTopMenu = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    tags: ['ocs_ui'],
    summary: 'Register a top menu entry for the calling ExApp',
    successDescription: 'Top menu entry registered',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('Unique name of the menu entry')),
      displayName: v.pipe(v.string(), v.description('Human-readable display name')),
      icon: v.pipe(v.optional(v.string(), ''), v.description('Icon to display for the menu entry')),
      adminRequired: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        v.description('Whether the entry is only visible to admins (1) or to everyone (0)'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiTopMenu = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    tags: ['ocs_ui'],
    summary: 'Unregister a top menu entry of the calling ExApp',
    successDescription: 'Top menu entry unregistered',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiInitialState = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    tags: ['ocs_ui'],
    summary: 'Get an initial state of the calling ExApp',
    successDescription: 'Initial state returned',
  })
  .input(v.object({ type: v.string(), name: v.string(), key: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: InitialStateSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1UiInitialState = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    tags: ['ocs_ui'],
    summary: 'Set an initial state for a page of the calling ExApp',
    successDescription: 'Initial state set',
  })
  .input(
    v.object({
      type: v.pipe(v.string(), v.description('Page type the initial state belongs to')),
      name: v.pipe(v.string(), v.description('Name of the page')),
      key: v.pipe(v.string(), v.description('Initial state key')),
      value: v.pipe(v.record(v.string(), v.object({})), v.description('Initial state value')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiInitialState = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    tags: ['ocs_ui'],
    summary: 'Delete an initial state of the calling ExApp',
    successDescription: 'Initial state deleted',
  })
  .input(v.object({ type: v.string(), name: v.string(), key: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiScript = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    tags: ['ocs_ui'],
    summary: 'Get a script of the calling ExApp',
    successDescription: 'Script returned',
  })
  .input(v.object({ type: v.string(), name: v.string(), path: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ScriptSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1UiScript = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    tags: ['ocs_ui'],
    summary: 'Register a script for a page of the calling ExApp',
    successDescription: 'Script registered',
  })
  .input(
    v.object({
      type: v.pipe(v.string(), v.description('Page type the script belongs to')),
      name: v.pipe(v.string(), v.description('Name of the page')),
      path: v.pipe(v.string(), v.description('Path to the script file inside the ExApp')),
      afterAppId: v.pipe(
        v.optional(v.string(), ''),
        v.description('Load the script after the script of this app'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiScript = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    tags: ['ocs_ui'],
    summary: 'Delete a script of the calling ExApp',
    successDescription: 'Script deleted',
  })
  .input(v.object({ type: v.string(), name: v.string(), path: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiStyle = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    tags: ['ocs_ui'],
    summary: 'Get a style of the calling ExApp',
    successDescription: 'Style returned',
  })
  .input(v.object({ type: v.string(), name: v.string(), path: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: StyleSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1UiStyle = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    tags: ['ocs_ui'],
    summary: 'Register a style for a page of the calling ExApp',
    successDescription: 'Style registered',
  })
  .input(
    v.object({
      type: v.pipe(v.string(), v.description('Page type the style belongs to')),
      name: v.pipe(v.string(), v.description('Name of the page')),
      path: v.pipe(v.string(), v.description('Path to the style file inside the ExApp')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiStyle = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    tags: ['ocs_ui'],
    summary: 'Delete a style of the calling ExApp',
    successDescription: 'Style deleted',
  })
  .input(v.object({ type: v.string(), name: v.string(), path: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiSettings = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    tags: ['ocs_settings'],
    summary: 'Get a declarative settings form of the calling ExApp',
    successDescription: 'Settings form returned',
  })
  .input(v.object({ formId: v.string() }))
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1UiSettings = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    tags: ['ocs_settings'],
    summary: 'Register a declarative settings form for the calling ExApp',
    successDescription: 'Settings form registered',
  })
  .input(
    v.object({
      formScheme: v.pipe(
        v.record(v.string(), v.object({})),
        v.description('Declarative settings form scheme'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiSettings = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    tags: ['ocs_settings'],
    summary: 'Unregister a declarative settings form of the calling ExApp',
    successDescription: 'Settings form unregistered',
  })
  .input(v.object({ formId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    tags: ['task_processing'],
    summary: 'Get a Task Processing provider of the calling ExApp',
    successDescription: 'Provider returned',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    tags: ['task_processing'],
    summary: 'Register a Task Processing provider for the calling ExApp',
    successDescription: 'Provider registered',
  })
  .input(
    v.object({
      provider: v.pipe(
        v.record(v.string(), v.object({})),
        v.description('Task Processing provider definition'),
      ),
      customTaskType: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), v.object({}))),
          v.description('Custom task type definition, or null'),
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    tags: ['task_processing'],
    summary: 'Unregister a Task Processing provider of the calling ExApp',
    successDescription: 'Provider unregistered',
  })
  .input(v.object({ name: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1SetupCheck = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/setup_check',
    tags: ['setup_check'],
    summary: 'Opt the calling ExApp in to setup checks',
    description:
      'The ExApp is identified from the authenticated `ex-app-id` header, so it can only ever opt itself in. Its live results are then fetched from the ExApp\'s `/setup_checks` endpoint by a background job and surfaced in the admin "Security & setup warnings" panel.',
    successDescription: 'ExApp opted in to setup checks',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1SetupCheck = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/setup_check',
    tags: ['setup_check'],
    summary: 'Opt the calling ExApp out of setup checks',
    successDescription: 'ExApp opted out of setup checks',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
