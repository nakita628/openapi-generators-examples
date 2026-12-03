import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postApiV1IntegrationsCreate: oc
    .route({
      method: 'POST',
      path: '/api/v1/integrations.create',
      tags: ['Integration'],
      summary: 'Create Integration',
      description:
        "Use this endpoint to create an incoming or outgoing integration. For details, see <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>Integrations</a>.\n\nFrom Rocket.Chat 9.0.0, scripts are stored and run as written, without Babel. Existing scripts keep their transpiled version until they're edited and saved on Rocket.Chat 9.0.0 or later. See <a href='https://docs.rocket.chat/docs/integrations#script-compatibility' target='_blank'>Script compatibility</a> for the script patterns that must be updated.\n\nPermissions required to create incoming integrations:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n\nPermissions required to create outgoing integrations:\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed `skipTranspile`.       |\n|8.4.0            | Added `skipTranspile` field to opt-out of Babel transpilation |\n|1.1.0            | Separate permissions in incoming and outgoing.       |\n|0.49.0            | Added       |",
    })
    .input(
      type({
        type: type('string').describe(
          'The type of integration to create. The possible values are:\r\n* `webhook-incoming`\r\n* `webhook-outgoing`',
        ),
        username: type('string').describe('The username to post this the messages as.'),
        channel: type('string').describe(
          'The channel, group, or @username. The value can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
        ),
        scriptEnabled: type('boolean').describe('Whether the script should be enabled.'),
        'script?': type('string').describe(
          'The script that is triggered when this integration is triggered.',
        ),
        name: type('string').describe('The name of the integration.'),
        enabled: type('boolean').describe('Whether this integration should be enabled or not.'),
        'alias?': type('string').describe(
          'The alias which should be applied to messages when this integration is processed.',
        ),
        'avatar?': type('string').describe(
          'The logo to apply to the messages that this integration sends. For example, http://res.guggy.com/logo_128.png',
        ),
        'emoji?': type('string').describe(
          'The emoji which should be displayed as the avatar for messages from this integration.',
        ),
        event: type('string').describe(
          '**Required for outgoing integrations.**\n\nThe type of event can be any of the following: \n* `sendMessage`\n* `fileUploaded`\n* `roomArchived`\n* `roomCreated`\n* `roomJoined`\n* `roomLeft`\n* `userCreated`',
        ),
        urls: type('string[]').describe(
          '**Required for outgoing integrations.**\n\nThe urls to call whenever this integration is triggered.',
        ),
        'triggerWords?': type('string').describe(
          'This is an outgoing integration parameter.\nSpecific words, separated by commas, that should trigger this integration.',
        ),
        'token?': type('string').describe(
          'This is an outgoing integration parameter.\nIf your integration requires a special token from the server (API key), use this parameter.',
        ),
      }),
    )
    .output(
      type({
        'integration?': type({
          'type?': 'string',
          'username?': 'string',
          'channel?': 'string[]',
          'scriptEnabled?': 'boolean',
          'name?': 'string',
          'enabled?': 'boolean',
          'scriptEngine?': 'string',
          'overrideDestinationChannelEnabled?': 'boolean',
          'token?': 'string',
          'userId?': 'string',
          '_createdAt?': 'string',
          '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_id?': 'string',
        }),
        'success?': 'boolean',
      }),
    ),
  getApiV1IntegrationsGet: oc
    .route({
      method: 'GET',
      path: '/api/v1/integrations.get',
      tags: ['Integration'],
      summary: 'Get Integration',
      description:
        'Get the information of a specific incoming or outgoing integration.\n\nPermissions required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
    })
    .input(type({ integrationId: type('string'), 'createdBy?': type('string') }))
    .output(
      type({
        'integration?': type({
          '_id?': 'string',
          'type?': 'string',
          'username?': 'string',
          'channel?': 'string[]',
          'scriptEnabled?': 'boolean',
          'name?': 'string',
          'enabled?': 'boolean',
          'event?': 'string',
          'urls?': 'string[]',
          'scriptEngine?': 'string',
          'userId?': 'string',
          '_createdAt?': 'string',
          '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
        }),
        'success?': 'boolean',
      }),
    ),
  getApiV1IntegrationsHistory: oc
    .route({
      method: 'GET',
      path: '/api/v1/integrations.history',
      tags: ['Integration'],
      summary: 'Get Integration History',
      description:
        'Any of the following permissions is required:\n * `manage-incoming-integrations`\n * `manage-own-incoming-integrations`\n * `manage-outgoing-integrations`\n * `manage-own-outgoing-integrations`\n \n The endpoint returns the integration history based on the user permissions.\n ### Changelog\n |Version      | Description | \n | ---------------- | ------------|\n |9.0.0            | Removed the `fields` and `query` parameters.       |\n |1.1.0            | Separate permissions in incoming and outgoing.       |\n |0.53.0            | Added       |',
    })
    .input(
      type({
        id: type('string'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown'),
      }),
    )
    .output(
      type({
        'history?': type(type({})).array(),
        'offset?': 'number.integer',
        'items?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    ),
  postApiV1IntegrationsClearHistory: oc
    .route({
      method: 'POST',
      path: '/api/v1/integrations.clearHistory',
      tags: ['Integration'],
      summary: 'Clear Integration History',
      description:
        "Clear the history of an outgoing <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>integration</a>. \n\nAny of the following permissions is required:\n  * `manage-outgoing-integrations`\n  * `manage-own-outgoing-integrations` (clears history only for integrations created by the calling user)\n\n### Changelog\n|Version      | Description |\n| ---------------- | ------------|\n|8.7.0            | Added       |",
    })
    .input(
      type({
        integrationId: type('string').describe(
          'The ID of the integration whose history you want to clear.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' })),
  postApiV1IntegrationsReplayOutgoing: oc
    .route({
      method: 'POST',
      path: '/api/v1/integrations.replayOutgoing',
      tags: ['Integration'],
      summary: 'Replay Outgoing Integration',
      description:
        "Replay a history entry of an outgoing <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>integration</a>, triggering the integration again with the recorded data. \n\nAny of the following permissions is required:\n  * `manage-outgoing-integrations`\n  * `manage-own-outgoing-integrations` (replays only integrations created by the calling user)\n\n### Changelog\n|Version      | Description |\n| ---------------- | ------------|\n|8.7.0            | Added       |",
    })
    .input(
      type({
        integrationId: type('string').describe('The ID of the outgoing integration.'),
        historyId: type('string').describe(
          "The ID of the integration history to replay. Use the <a href='https://developer.rocket.chat/apidocs/get-integration-history' target='_blank'>Get Integration History</a> endpoint to list history entries.",
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' })),
  getApiV1IntegrationsList: oc
    .route({
      method: 'GET',
      path: '/api/v1/integrations.list',
      tags: ['Integration'],
      summary: 'Get List of Integrations',
      description:
        'Any of the following permissions is required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\nThe endpoint returns the integrations based on the user permissions.\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0            | Removed the `fields` and `query` parameters.       |\n|7.0.0            | Added `name` and `type` query parameters for filtering.       |\n|1.1.0            | Separate permissions in incoming and outgoing.       |\n|0.49.0            | Added       |',
    })
    .input(
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'type?': type('string'),
        'sort?': type('unknown'),
      }),
    )
    .output(
      type({
        'integrations?': type(
          type({
            '_id?': 'string',
            'enabled?': 'boolean',
            'username?': 'string',
            'alias?': 'string',
            'avatar?': 'string',
            'name?': 'string',
            'triggerWords?': 'string[]',
            'urls?': 'string[]',
            'token?': 'string',
            'script?': 'string',
            'scriptEnabled?': 'boolean',
            'impersonateUser?': 'boolean',
            'scriptCompiled?': 'string',
            'scriptError?': 'string',
            'type?': 'string',
            'userId?': 'string',
            'channel?': type(type({})).array(),
            '_createdAt?': 'string',
            '_createdBy?': type({ 'username?': 'string', '_id?': 'string' }),
            '_updatedAt?': 'string',
          }),
        ).array(),
        'offset?': 'number.integer',
        'items?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    ),
  putApiV1IntegrationsUpdate: oc
    .route({
      method: 'PUT',
      path: '/api/v1/integrations.update',
      tags: ['Integration'],
      summary: 'Update Integration',
      description:
        "Update an existing integration.\n\nFrom Rocket.Chat 9.0.0, scripts are stored and run as written, without Babel. Existing scripts keep their transpiled version until they're edited and saved on Rocket.Chat 9.0.0 or later. See <a href='https://docs.rocket.chat/docs/integrations#script-compatibility' target='_blank'>Script compatibility</a> for the script patterns that must be updated.\n\nPermissions required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0            | Removed `skipTranspile`.       |\n|8.4.0   | Added `skipTranspile` field to opt-out of Babel transpilation |\n|3.4.0            | Added       |",
    })
    .input(
      type({
        type: type('string').describe(
          'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
        ),
        name: type('string').describe('The name of the integration.'),
        enabled: type('boolean').describe('Whether this integration should be enabled or not.'),
        username: type('string').describe('The username to post this the messages as.'),
        scriptEnabled: type('boolean').describe('Whether the script should be enabled.'),
        channel: type('string').describe(
          'The channel, group, or @username. The values can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
        ),
        integrationId: type('string').describe('The integration ID.'),
        'urls?': type('string[]').describe(
          'The urls to call whenever this integration is triggered.',
        ),
        'event?': type('string').describe(
          'This field is required only for outgoing integrations. \r\nThe type of event can be any of these: `sendMessage`, `fileUploaded`, `roomArchived`, `roomCreated`, `roomJoined`, `roomLeft`, `userCreated`.',
        ),
        'triggerWords?': type('string').describe(
          'Specific words, separated by commas, which should trigger this integration.',
        ),
        'alias?': type('string').describe(
          'The alias which should be applied to messages when this integration is processed.',
        ),
        'avatar?': type('string').describe(
          'The logo to apply to the messages that this integration sends.',
        ),
        'emoji?': type('string').describe(
          'The emoji which should be displayed as the avatar for messages from this integration.',
        ),
        'token?': type('string').describe(
          'If your integration requires a special token from the server (API key), use this parameter.',
        ),
        'script?': type('string').describe('Script triggered when this integration is triggered.'),
        'targetChannel?': type('string').describe('The channel where messages will be sent to.'),
        'target_url?': type('string').describe('The target url to set.'),
      }),
    )
    .output(
      type({
        'integration?': type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'channel?': 'string[]',
          'username?': 'string',
          'name?': 'string',
          'alias?': 'string',
          'avatarUrl?': 'string',
          'emoji?': 'string',
          'scriptEnabled?': 'boolean',
          'script?': 'string',
          'type?': 'string',
          'token?': 'string',
          'userId?': 'string',
          '_createdAt?': 'string',
          '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
          '_updatedBy?': type({ '_id?': 'string', 'username?': 'string' }),
        }),
        'success?': 'boolean',
      }),
    ),
  postApiV1IntegrationsRemove: oc
    .route({
      method: 'POST',
      path: '/api/v1/integrations.remove',
      tags: ['Integration'],
      summary: 'Remove Integration',
      description:
        'Remove an integration from the workspace.\n\nAny of the following permissions is required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.1.0            | Separate permissions in incoming and outgoing.       |\n|0.49.0            | Added       |',
    })
    .input(
      type({
        integrationId: type('string').describe('The integration ID to remove.'),
        type: type('string').describe(
          'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
        ),
      }),
    )
    .output(
      type({
        'integration?': type({
          'type?': 'string',
          'username?': 'string',
          'channel?': 'boolean',
          'scriptEnabled?': 'string',
          'name?': 'string',
          'enabled?': 'string',
        }),
      }),
    ),
  getHooksIntegrationIdToken: oc
    .route({
      method: 'GET',
      path: '/hooks/{integrationId}/{token}',
      tags: ['Incoming Webhooks'],
      summary: 'Execute Incoming Webhook',
      description:
        "Send data to an incoming webhook created under **Manage** → **Workspace** → **Integrations**. For setup details, see <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>Integrations</a>.\n\nAuthentication uses the integration ID and token in the URL. User auth headers are not required.\n\nRequests are limited by the workspace API rate limiter (**Manage** → **Workspace** → **Settings** → **Rate Limiter** → **API Rate Limiter**). The limit is applied to the webhook path. The same webhook shares one rate-limit budget across different query strings and hosts.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Rate limit keyed by webhook path only, ignoring query string and host. |",
    })
    .input(type({ integrationId: type('string'), token: type('string') }))
    .output(type({ 'success?': 'boolean' })),
  postHooksIntegrationIdToken: oc
    .route({
      method: 'POST',
      path: '/hooks/{integrationId}/{token}',
      tags: ['Incoming Webhooks'],
      summary: 'Execute Incoming Webhook',
      description:
        "Send data to an incoming webhook created under **Manage** → **Workspace** → **Integrations**. For setup details, see <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>Integrations</a>.\n\nAuthentication uses the integration ID and token in the URL. User auth headers are not required.\n\nRequests are limited by the workspace API rate limiter (**Manage** → **Workspace** → **Settings** → **Rate Limiter** → **API Rate Limiter**). The limit is applied to the webhook path. The same webhook shares one rate-limit budget across different query strings and hosts.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Rate limit keyed by webhook path only, ignoring query string and host. |",
    })
    .input(
      type({
        integrationId: type('string'),
        token: type('string'),
        text: type('string').describe('The message text to post.'),
      }),
    )
    .output(type({ 'success?': 'boolean' })),
  postApiV1OauthAppsCreate: oc
    .route({
      method: 'POST',
      path: '/api/v1/oauth-apps.create',
      tags: ['OAuth Apps'],
      summary: 'Create OAuth App',
      description:
        "Create an app to log in to third-party applications. For details, you can refer to the <a href='https://docs.rocket.chat/docs/third-party-login' target='_blank'> Third-party login user guide</a>. Permission required: `manage-oauth-apps`'",
    })
    .input(
      type({
        name: type('string').describe('Name of the app that you want to create.'),
        redirectUri: type('string').describe('The URL to redirect the OAuth app.'),
        active: type('boolean').describe(
          'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
        ),
      }),
    )
    .output(
      type({
        'application?': type({
          'name?': 'string',
          'redirectUri?': 'string',
          'active?': 'boolean',
          'clientId?': 'string',
          'clientSecret?': 'string',
          '_createdAt?': 'string',
          '_updatedAt?': 'string',
          '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_id?': 'string',
        }),
        'success?': 'boolean',
      }),
    ),
  postApiV1OauthAppsUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/oauth-apps.update',
      tags: ['OAuth Apps'],
      summary: 'Update OAuth App',
      description: 'Update an existing app. Permission required: `manage-oauth-apps`',
    })
    .input(
      type({
        name: type('string').describe('Name of the app that you want to update.'),
        redirectUri: type('string').describe('The URL to redirect the OAuth app.'),
        active: type('boolean').describe(
          'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
        ),
        appId: type('string').describe(
          "The app ID. The app ID. This is created when you create an app. You can use the <a href='https://developer.rocket.chat/apidocs/get-list-of-oauth-apps' target='_blank'>Get List of OAuth Apps</a> endpoint to get the app ID.",
        ),
      }),
    )
    .output(
      type({
        '_id?': 'string',
        'name?': 'string',
        'redirectUri?': 'string',
        'active?': 'boolean',
        'clientId?': 'string',
        'clientSecret?': 'string',
        '_createdAt?': 'string',
        '_updatedAt?': 'string',
        '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_updatedBy?': type({ '_id?': 'string', 'username?': 'string' }),
        'success?': 'boolean',
      }),
    ),
  getApiV1OauthAppsList: oc
    .route({
      method: 'GET',
      path: '/api/v1/oauth-apps.list',
      tags: ['OAuth Apps'],
      summary: 'Get List of OAuth Apps',
      description:
        'Use this endpoint to get the list of apps. Permission required: `manage-oauth-apps`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
    })
    .output(
      type({
        'oauthApps?': type(
          type({
            '_id?': 'string',
            'name?': 'string',
            'active?': 'boolean',
            'clientId?': 'string',
            'clientSecret?': 'string',
            'redirectUri?': 'string',
            '_createdAt?': 'string',
            '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
            '_updatedAt?': 'string',
          }),
        ).array(),
        'success?': 'boolean',
      }),
    ),
  getApiV1OauthAppsGet: oc
    .route({
      method: 'GET',
      path: '/api/v1/oauth-apps.get',
      tags: ['OAuth Apps'],
      summary: 'Get OAuth App',
      description:
        'Retrieves an OAuth app by ID or client ID.\n\nPermission required: `manage-oauth-apps`. The endpoint can be accessed even without this permission, but sensitive information (such as client secrets) will be filtered out.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
    })
    .input(type({ 'clientId?': type('string'), '_id?': type('string') }))
    .output(
      type({
        'oauthApp?': type({
          '_id?': 'string',
          'name?': 'string',
          'active?': 'boolean',
          'clientId?': 'string',
          'clientSecret?': 'string',
          'redirectUri?': 'string',
          '_createdAt?': 'string',
          '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
        }),
        'success?': 'boolean',
      }),
    ),
  postApiV1OauthAppsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/oauth-apps.delete',
      tags: ['OAuth Apps'],
      summary: 'Delete OAuth App',
      description: 'Permission required: `manage-oauth-apps`',
    })
    .input(type({ appId: type('string').describe('The OAuth app ID that you want to delete.') }))
    .output(type({ 'success?': 'boolean' })),
}
