import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      level: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)',
        }),
      message: z.string().meta({ description: 'Message to log' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1Users = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/users',
    tags: ['ocs_api'],
    summary: 'Get a list of all Nextcloud user IDs',
    successDescription: 'Users list returned',
  })
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }))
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
    z.object({
      appId: z.string(),
      progress: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Initialization progress in percent (0-100)' }),
      error: z
        .string()
        .default('')
        .meta({ description: 'Error message in case the initialization failed' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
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
    z.object({
      progress: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Initialization progress in percent (0-100)' }),
      error: z
        .string()
        .default('')
        .meta({ description: 'Error message in case the initialization failed' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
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
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
  .input(z.object({ url: z.string() }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ absolute_url: z.string() }) }),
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
    z.object({
      configKey: z.string().meta({ description: 'Configuration key' }),
      configValue: z.object({}).meta({ description: 'Configuration value' }),
      sensitive: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .default(null)
        .meta({
          description:
            'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ExAppConfigSchema }) }))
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
    z.object({
      'configKeys[]': z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    z.object({
      configKeys: z.array(z.string()).meta({ description: 'Configuration keys to retrieve' }),
    }),
  )
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ExAppConfigValueSchema) }) }),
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
    z.object({
      configKey: z.string().meta({ description: 'Preference key' }),
      configValue: z.object({}).meta({ description: 'Preference value' }),
      sensitive: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .default(null)
        .meta({
          description:
            'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }) }))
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
    z.object({
      'configKeys[]': z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    z.object({
      configKeys: z.array(z.string()).meta({ description: 'Preference keys to retrieve' }),
    }),
  )
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ExAppConfigValueSchema) }) }),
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
    z.object({
      params: z.record(z.string(), z.object({})).meta({ description: 'Notification parameters' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: NotificationSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1OccCommand = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    tags: ['occ_command'],
    summary: 'Get an occ command of the calling ExApp',
    successDescription: 'Command returned',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: OccCommandSchema }) }))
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
    z.object({
      name: z.string().meta({ description: 'Name of the command' }),
      description: z.string().meta({ description: 'Description of the command' }),
      execute_handler: z
        .string()
        .meta({ description: 'Handler route called when the command is executed' }),
      hidden: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(0n)
        .meta({ description: 'Whether the command is hidden from the command list (1) or not (0)' })
        .exactOptional(),
      arguments: z
        .array(z.object({}))
        .default([])
        .meta({ description: 'Command argument definitions' })
        .exactOptional(),
      options: z
        .array(z.object({}))
        .default([])
        .meta({ description: 'Command option definitions' })
        .exactOptional(),
      usages: z
        .array(z.object({}))
        .default([])
        .meta({ description: 'Example usages of the command' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1OccCommand = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    tags: ['occ_command'],
    summary: 'Unregister an occ command of the calling ExApp',
    successDescription: 'Command unregistered',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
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
    z.object({
      name: z.string().meta({ description: 'Bot display name' }),
      route: z.string().meta({ description: 'ExApp route that receives bot messages' }),
      description: z.string().meta({ description: 'Description of the bot' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: TalkBotSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1TalkBot = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/talk_bot',
    tags: ['talk_bot'],
    summary: 'Unregister a Talk bot of the calling ExApp',
    successDescription: 'Talk bot unregistered',
  })
  .input(z.object({ route: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRoute = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/talk_proxy/{appId}/{route}',
    tags: ['talk_bot'],
    summary: 'Proxy a Talk chat message to the bot of a registered ExApp',
    successDescription: 'Message proxied to the ExApp bot',
  })
  .input(z.object({ appId: z.string(), route: z.string().regex(/^.+$/) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    tags: ['ocs_ui'],
    summary: 'Get a files action menu entry of the calling ExApp',
    successDescription: 'File action menu entry returned',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: FileActionSchema }) }))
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
    z.object({
      name: z.string().meta({ description: 'Unique name of the action' }),
      displayName: z.string().meta({ description: 'Human-readable display name' }),
      actionHandler: z
        .string()
        .meta({ description: 'Handler route called when the action is triggered' }),
      icon: z
        .string()
        .default('')
        .meta({ description: 'Icon to display next to the action' })
        .exactOptional(),
      mime: z
        .string()
        .default('file')
        .meta({ description: 'Mimetype the action applies to' })
        .exactOptional(),
      permissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(31n)
        .meta({ description: 'Required permissions on the file' })
        .exactOptional(),
      order: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(0n)
        .meta({ description: 'Ordering of the action in the menu' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    tags: ['ocs_ui'],
    summary: 'Unregister a files action menu entry of the calling ExApp',
    successDescription: 'File action menu entry unregistered',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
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
    z.object({
      name: z.string().meta({ description: 'Unique name of the action' }),
      displayName: z.string().meta({ description: 'Human-readable display name' }),
      actionHandler: z
        .string()
        .meta({ description: 'Handler route called when the action is triggered' }),
      icon: z
        .string()
        .default('')
        .meta({ description: 'Icon to display next to the action' })
        .exactOptional(),
      mime: z
        .string()
        .default('file')
        .meta({ description: 'Mimetype the action applies to' })
        .exactOptional(),
      permissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(31n)
        .meta({ description: 'Required permissions on the file' })
        .exactOptional(),
      order: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(0n)
        .meta({ description: 'Ordering of the action in the menu' })
        .exactOptional(),
      defaultAction: z
        .string()
        .default('')
        .meta({
          description: "Whether this is the default action: one of '', 'default' or 'hidden'",
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiTopMenu = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    tags: ['ocs_ui'],
    summary: 'Get a top menu entry of the calling ExApp',
    successDescription: 'Top menu entry returned',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: TopMenuSchema }) }))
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
    z.object({
      name: z.string().meta({ description: 'Unique name of the menu entry' }),
      displayName: z.string().meta({ description: 'Human-readable display name' }),
      icon: z
        .string()
        .default('')
        .meta({ description: 'Icon to display for the menu entry' })
        .exactOptional(),
      adminRequired: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(0n)
        .meta({ description: 'Whether the entry is only visible to admins (1) or to everyone (0)' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiTopMenu = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    tags: ['ocs_ui'],
    summary: 'Unregister a top menu entry of the calling ExApp',
    successDescription: 'Top menu entry unregistered',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiInitialState = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    tags: ['ocs_ui'],
    summary: 'Get an initial state of the calling ExApp',
    successDescription: 'Initial state returned',
  })
  .input(z.object({ type: z.string(), name: z.string(), key: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: InitialStateSchema }) }))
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
    z.object({
      type: z.string().meta({ description: 'Page type the initial state belongs to' }),
      name: z.string().meta({ description: 'Name of the page' }),
      key: z.string().meta({ description: 'Initial state key' }),
      value: z.record(z.string(), z.object({})).meta({ description: 'Initial state value' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiInitialState = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    tags: ['ocs_ui'],
    summary: 'Delete an initial state of the calling ExApp',
    successDescription: 'Initial state deleted',
  })
  .input(z.object({ type: z.string(), name: z.string(), key: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiScript = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    tags: ['ocs_ui'],
    summary: 'Get a script of the calling ExApp',
    successDescription: 'Script returned',
  })
  .input(z.object({ type: z.string(), name: z.string(), path: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ScriptSchema }) }))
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
    z.object({
      type: z.string().meta({ description: 'Page type the script belongs to' }),
      name: z.string().meta({ description: 'Name of the page' }),
      path: z.string().meta({ description: 'Path to the script file inside the ExApp' }),
      afterAppId: z
        .string()
        .default('')
        .meta({ description: 'Load the script after the script of this app' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiScript = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    tags: ['ocs_ui'],
    summary: 'Delete a script of the calling ExApp',
    successDescription: 'Script deleted',
  })
  .input(z.object({ type: z.string(), name: z.string(), path: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiStyle = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    tags: ['ocs_ui'],
    summary: 'Get a style of the calling ExApp',
    successDescription: 'Style returned',
  })
  .input(z.object({ type: z.string(), name: z.string(), path: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: StyleSchema }) }))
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
    z.object({
      type: z.string().meta({ description: 'Page type the style belongs to' }),
      name: z.string().meta({ description: 'Name of the page' }),
      path: z.string().meta({ description: 'Path to the style file inside the ExApp' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiStyle = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    tags: ['ocs_ui'],
    summary: 'Delete a style of the calling ExApp',
    successDescription: 'Style deleted',
  })
  .input(z.object({ type: z.string(), name: z.string(), path: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiSettings = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    tags: ['ocs_settings'],
    summary: 'Get a declarative settings form of the calling ExApp',
    successDescription: 'Settings form returned',
  })
  .input(z.object({ formId: z.string() }))
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({})) }) }),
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
    z.object({
      formScheme: z
        .record(z.string(), z.object({}))
        .meta({ description: 'Declarative settings form scheme' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiSettings = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    tags: ['ocs_settings'],
    summary: 'Unregister a declarative settings form of the calling ExApp',
    successDescription: 'Settings form unregistered',
  })
  .input(z.object({ formId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    tags: ['task_processing'],
    summary: 'Get a Task Processing provider of the calling ExApp',
    successDescription: 'Provider returned',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }) }))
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
    z.object({
      provider: z
        .record(z.string(), z.object({}))
        .meta({ description: 'Task Processing provider definition' }),
      customTaskType: z
        .record(z.string(), z.object({}))
        .nullable()
        .meta({ description: 'Custom task type definition, or null' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    tags: ['task_processing'],
    summary: 'Unregister a Task Processing provider of the calling ExApp',
    successDescription: 'Provider unregistered',
  })
  .input(z.object({ name: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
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
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1SetupCheck = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/setup_check',
    tags: ['setup_check'],
    summary: 'Opt the calling ExApp out of setup checks',
    successDescription: 'ExApp opted out of setup checks',
  })
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
