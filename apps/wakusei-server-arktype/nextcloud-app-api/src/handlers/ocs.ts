import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      level: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)'),
      message: type('string').describe('Message to log'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1Users = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/users',
    tags: ['ocs_api'],
    summary: 'Get a list of all Nextcloud user IDs',
    successDescription: 'Users list returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) }))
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
    type({
      appId: type('string'),
      progress: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Initialization progress in percent (0-100)'),
      'error?': type('string').describe('Error message in case the initialization failed'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
    type({
      progress: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Initialization progress in percent (0-100)'),
      'error?': type('string').describe('Error message in case the initialization failed'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
  .input(type({ url: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ absolute_url: 'string' }) }) }))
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
    type({
      configKey: type('string').describe('Configuration key'),
      configValue: type({}).describe('Configuration value'),
      'sensitive?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Whether the value is sensitive and should be stored encrypted (1) or not (0)'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ExAppConfigSchema }) }))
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
    type({
      'configKeys[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
  .input(type({ configKeys: type('string[]').describe('Configuration keys to retrieve') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ExAppConfigValueSchema).array() }) }))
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
    type({
      configKey: type('string').describe('Preference key'),
      configValue: type({}).describe('Preference value'),
      'sensitive?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Whether the value is sensitive and should be stored encrypted (1) or not (0)'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }) }))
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
    type({
      'configKeys[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
  .input(type({ configKeys: type('string[]').describe('Preference keys to retrieve') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ExAppConfigValueSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1Notification = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/notification',
    tags: ['notifications'],
    summary: 'Send a notification to a user on behalf of the calling ExApp',
    successDescription: 'Notification sent',
  })
  .input(type({ params: type({ '[string]': type({}) }).describe('Notification parameters') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: NotificationSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1OccCommand = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    tags: ['occ_command'],
    summary: 'Get an occ command of the calling ExApp',
    successDescription: 'Command returned',
  })
  .input(type({ name: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: OccCommandSchema }) }))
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
    type({
      name: type('string').describe('Name of the command'),
      description: type('string').describe('Description of the command'),
      execute_handler: type('string').describe('Handler route called when the command is executed'),
      'hidden?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Whether the command is hidden from the command list (1) or not (0)'),
      'arguments?': type(type({})).array().describe('Command argument definitions'),
      'options?': type(type({})).array().describe('Command option definitions'),
      'usages?': type(type({})).array().describe('Example usages of the command'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1OccCommand = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    tags: ['occ_command'],
    summary: 'Unregister an occ command of the calling ExApp',
    successDescription: 'Command unregistered',
  })
  .input(type({ name: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
    type({
      name: type('string').describe('Bot display name'),
      route: type('string').describe('ExApp route that receives bot messages'),
      description: type('string').describe('Description of the bot'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: TalkBotSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1TalkBot = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/talk_bot',
    tags: ['talk_bot'],
    summary: 'Unregister a Talk bot of the calling ExApp',
    successDescription: 'Talk bot unregistered',
  })
  .input(type({ route: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRoute = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/app_api/api/v1/talk_proxy/{appId}/{route}',
    tags: ['talk_bot'],
    summary: 'Proxy a Talk chat message to the bot of a registered ExApp',
    successDescription: 'Message proxied to the ExApp bot',
  })
  .input(type({ appId: type('string'), route: type('string').and(/^.+$/) }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    tags: ['ocs_ui'],
    summary: 'Get a files action menu entry of the calling ExApp',
    successDescription: 'File action menu entry returned',
  })
  .input(type({ name: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: FileActionSchema }) }))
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
    type({
      name: type('string').describe('Unique name of the action'),
      displayName: type('string').describe('Human-readable display name'),
      actionHandler: type('string').describe('Handler route called when the action is triggered'),
      'icon?': type('string').describe('Icon to display next to the action'),
      'mime?': type('string').describe('Mimetype the action applies to'),
      'permissions?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Required permissions on the file'),
      'order?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Ordering of the action in the menu'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    tags: ['ocs_ui'],
    summary: 'Unregister a files action menu entry of the calling ExApp',
    successDescription: 'File action menu entry unregistered',
  })
  .input(type({ name: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
    type({
      name: type('string').describe('Unique name of the action'),
      displayName: type('string').describe('Human-readable display name'),
      actionHandler: type('string').describe('Handler route called when the action is triggered'),
      'icon?': type('string').describe('Icon to display next to the action'),
      'mime?': type('string').describe('Mimetype the action applies to'),
      'permissions?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Required permissions on the file'),
      'order?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Ordering of the action in the menu'),
      'defaultAction?': type('string').describe(
        "Whether this is the default action: one of '', 'default' or 'hidden'",
      ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiTopMenu = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    tags: ['ocs_ui'],
    summary: 'Get a top menu entry of the calling ExApp',
    successDescription: 'Top menu entry returned',
  })
  .input(type({ name: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: TopMenuSchema }) }))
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
    type({
      name: type('string').describe('Unique name of the menu entry'),
      displayName: type('string').describe('Human-readable display name'),
      'icon?': type('string').describe('Icon to display for the menu entry'),
      'adminRequired?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Whether the entry is only visible to admins (1) or to everyone (0)'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiTopMenu = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    tags: ['ocs_ui'],
    summary: 'Unregister a top menu entry of the calling ExApp',
    successDescription: 'Top menu entry unregistered',
  })
  .input(type({ name: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiInitialState = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    tags: ['ocs_ui'],
    summary: 'Get an initial state of the calling ExApp',
    successDescription: 'Initial state returned',
  })
  .input(type({ type: type('string'), name: type('string'), key: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: InitialStateSchema }) }))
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
    type({
      type: type('string').describe('Page type the initial state belongs to'),
      name: type('string').describe('Name of the page'),
      key: type('string').describe('Initial state key'),
      value: type({ '[string]': type({}) }).describe('Initial state value'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiInitialState = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    tags: ['ocs_ui'],
    summary: 'Delete an initial state of the calling ExApp',
    successDescription: 'Initial state deleted',
  })
  .input(type({ type: type('string'), name: type('string'), key: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiScript = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    tags: ['ocs_ui'],
    summary: 'Get a script of the calling ExApp',
    successDescription: 'Script returned',
  })
  .input(type({ type: type('string'), name: type('string'), path: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ScriptSchema }) }))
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
    type({
      type: type('string').describe('Page type the script belongs to'),
      name: type('string').describe('Name of the page'),
      path: type('string').describe('Path to the script file inside the ExApp'),
      'afterAppId?': type('string').describe('Load the script after the script of this app'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiScript = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    tags: ['ocs_ui'],
    summary: 'Delete a script of the calling ExApp',
    successDescription: 'Script deleted',
  })
  .input(type({ type: type('string'), name: type('string'), path: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiStyle = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    tags: ['ocs_ui'],
    summary: 'Get a style of the calling ExApp',
    successDescription: 'Style returned',
  })
  .input(type({ type: type('string'), name: type('string'), path: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: StyleSchema }) }))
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
    type({
      type: type('string').describe('Page type the style belongs to'),
      name: type('string').describe('Name of the page'),
      path: type('string').describe('Path to the style file inside the ExApp'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiStyle = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    tags: ['ocs_ui'],
    summary: 'Delete a style of the calling ExApp',
    successDescription: 'Style deleted',
  })
  .input(type({ type: type('string'), name: type('string'), path: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1UiSettings = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    tags: ['ocs_settings'],
    summary: 'Get a declarative settings form of the calling ExApp',
    successDescription: 'Settings form returned',
  })
  .input(type({ formId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type({}) }) }) }))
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
    type({
      formScheme: type({ '[string]': type({}) }).describe('Declarative settings form scheme'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1UiSettings = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    tags: ['ocs_settings'],
    summary: 'Unregister a declarative settings form of the calling ExApp',
    successDescription: 'Settings form unregistered',
  })
  .input(type({ formId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    tags: ['task_processing'],
    summary: 'Get a Task Processing provider of the calling ExApp',
    successDescription: 'Provider returned',
  })
  .input(type({ name: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }) }))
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
    type({
      provider: type({ '[string]': type({}) }).describe('Task Processing provider definition'),
      'customTaskType?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('Custom task type definition, or null'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    tags: ['task_processing'],
    summary: 'Unregister a Task Processing provider of the calling ExApp',
    successDescription: 'Provider unregistered',
  })
  .input(type({ name: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsAppApiApiV1SetupCheck = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/app_api/api/v1/setup_check',
    tags: ['setup_check'],
    summary: 'Opt the calling ExApp out of setup checks',
    successDescription: 'ExApp opted out of setup checks',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
