import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        type: z
          .string()
          .meta({
            description:
              'The type of integration to create. The possible values are:\r\n* `webhook-incoming`\r\n* `webhook-outgoing`',
          }),
        username: z.string().meta({ description: 'The username to post this the messages as.' }),
        channel: z
          .string()
          .meta({
            description:
              'The channel, group, or @username. The value can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
            examples: ['#general'],
          }),
        scriptEnabled: z.boolean().meta({ description: 'Whether the script should be enabled.' }),
        script: z
          .string()
          .meta({ description: 'The script that is triggered when this integration is triggered.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the integration.' }),
        enabled: z
          .boolean()
          .meta({ description: 'Whether this integration should be enabled or not.' }),
        alias: z
          .string()
          .meta({
            description:
              'The alias which should be applied to messages when this integration is processed.',
          })
          .exactOptional(),
        avatar: z
          .string()
          .meta({
            description:
              'The logo to apply to the messages that this integration sends. For example, http://res.guggy.com/logo_128.png',
          })
          .exactOptional(),
        emoji: z
          .string()
          .meta({
            description:
              'The emoji which should be displayed as the avatar for messages from this integration.',
            examples: [':ghost:'],
          })
          .exactOptional(),
        event: z
          .string()
          .meta({
            description:
              '**Required for outgoing integrations.**\n\nThe type of event can be any of the following: \n* `sendMessage`\n* `fileUploaded`\n* `roomArchived`\n* `roomCreated`\n* `roomJoined`\n* `roomLeft`\n* `userCreated`',
          }),
        urls: z
          .array(z.string())
          .meta({
            description:
              '**Required for outgoing integrations.**\n\nThe urls to call whenever this integration is triggered.',
          }),
        triggerWords: z
          .string()
          .meta({
            description:
              'This is an outgoing integration parameter.\nSpecific words, separated by commas, that should trigger this integration.',
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'This is an outgoing integration parameter.\nIf your integration requires a special token from the server (API key), use this parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        integration: z
          .object({
            type: z.string().exactOptional(),
            username: z.string().exactOptional(),
            channel: z.array(z.string()).exactOptional(),
            scriptEnabled: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            enabled: z.boolean().exactOptional(),
            scriptEngine: z.string().exactOptional(),
            overrideDestinationChannelEnabled: z.boolean().exactOptional(),
            token: z.string().exactOptional(),
            userId: z.string().exactOptional(),
            _createdAt: z.string().exactOptional(),
            _createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _id: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
    .input(z.object({ integrationId: z.string(), createdBy: z.string().exactOptional() }))
    .output(
      z.object({
        integration: z
          .object({
            _id: z.string().exactOptional(),
            type: z.string().exactOptional(),
            username: z.string().exactOptional(),
            channel: z.array(z.string()).exactOptional(),
            scriptEnabled: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            enabled: z.boolean().exactOptional(),
            event: z.string().exactOptional(),
            urls: z.array(z.string()).exactOptional(),
            scriptEngine: z.string().exactOptional(),
            userId: z.string().exactOptional(),
            _createdAt: z.string().exactOptional(),
            _createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
      z.object({
        id: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        history: z.array(z.object({})).exactOptional(),
        offset: z.int().exactOptional(),
        items: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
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
      z.object({
        integrationId: z
          .string()
          .meta({
            description: 'The ID of the integration whose history you want to clear.',
            examples: ['nvdQuJQ6tE9HRFBzd'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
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
      z.object({
        integrationId: z
          .string()
          .meta({
            description: 'The ID of the outgoing integration.',
            examples: ['nvdQuJQ6tE9HRFBzd'],
          }),
        historyId: z
          .string()
          .meta({
            description:
              "The ID of the integration history to replay. Use the <a href='https://developer.rocket.chat/apidocs/get-integration-history' target='_blank'>Get Integration History</a> endpoint to list history entries.",
            examples: ['8G2GfBz3prSampleId'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        integrations: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              username: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              avatar: z.string().exactOptional(),
              name: z.string().exactOptional(),
              triggerWords: z.array(z.string()).exactOptional(),
              urls: z.array(z.string()).exactOptional(),
              token: z.string().exactOptional(),
              script: z.string().exactOptional(),
              scriptEnabled: z.boolean().exactOptional(),
              impersonateUser: z.boolean().exactOptional(),
              scriptCompiled: z.string().exactOptional(),
              scriptError: z.string().exactOptional(),
              type: z.string().exactOptional(),
              userId: z.string().exactOptional(),
              channel: z.array(z.object({})).exactOptional(),
              _createdAt: z.string().exactOptional(),
              _createdBy: z
                .object({ username: z.string().exactOptional(), _id: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        items: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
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
      z.object({
        type: z
          .string()
          .meta({
            description:
              'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
          }),
        name: z.string().meta({ description: 'The name of the integration.' }),
        enabled: z
          .boolean()
          .meta({ description: 'Whether this integration should be enabled or not.' }),
        username: z.string().meta({ description: 'The username to post this the messages as.' }),
        scriptEnabled: z.boolean().meta({ description: 'Whether the script should be enabled.' }),
        channel: z
          .string()
          .meta({
            description:
              'The channel, group, or @username. The values can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
          }),
        integrationId: z.string().meta({ description: 'The integration ID.' }),
        urls: z
          .array(z.string())
          .meta({ description: 'The urls to call whenever this integration is triggered.' })
          .exactOptional(),
        event: z
          .string()
          .meta({
            description:
              'This field is required only for outgoing integrations. \r\nThe type of event can be any of these: `sendMessage`, `fileUploaded`, `roomArchived`, `roomCreated`, `roomJoined`, `roomLeft`, `userCreated`.',
          })
          .exactOptional(),
        triggerWords: z
          .string()
          .meta({
            description:
              'Specific words, separated by commas, which should trigger this integration.',
          })
          .exactOptional(),
        alias: z
          .string()
          .meta({
            description:
              'The alias which should be applied to messages when this integration is processed.',
          })
          .exactOptional(),
        avatar: z
          .string()
          .meta({
            description: 'The logo to apply to the messages that this integration sends.',
            examples: ['http://res.guggy.com/logo_128.png'],
          })
          .exactOptional(),
        emoji: z
          .string()
          .meta({
            description:
              'The emoji which should be displayed as the avatar for messages from this integration.',
            examples: [':ghost:'],
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'If your integration requires a special token from the server (API key), use this parameter.',
          })
          .exactOptional(),
        script: z
          .string()
          .meta({ description: 'Script triggered when this integration is triggered.' })
          .exactOptional(),
        targetChannel: z
          .string()
          .meta({ description: 'The channel where messages will be sent to.' })
          .exactOptional(),
        target_url: z.string().meta({ description: 'The target url to set.' }).exactOptional(),
      }),
    )
    .output(
      z.object({
        integration: z
          .object({
            _id: z.string().exactOptional(),
            enabled: z.boolean().exactOptional(),
            channel: z.array(z.string()).exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
            alias: z.string().exactOptional(),
            avatarUrl: z.string().exactOptional(),
            emoji: z.string().exactOptional(),
            scriptEnabled: z.boolean().exactOptional(),
            script: z.string().exactOptional(),
            type: z.string().exactOptional(),
            token: z.string().exactOptional(),
            userId: z.string().exactOptional(),
            _createdAt: z.string().exactOptional(),
            _createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            _updatedBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
      z.object({
        integrationId: z.string().meta({ description: 'The integration ID to remove.' }),
        type: z
          .string()
          .meta({
            description:
              'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
          }),
      }),
    )
    .output(
      z.object({
        integration: z
          .object({
            type: z.string().exactOptional(),
            username: z.string().exactOptional(),
            channel: z.boolean().exactOptional(),
            scriptEnabled: z.string().exactOptional(),
            name: z.string().exactOptional(),
            enabled: z.string().exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ integrationId: z.string(), token: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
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
      z.object({
        integrationId: z.string(),
        token: z.string(),
        text: z.string().meta({ description: 'The message text to post.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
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
      z.object({
        name: z.string().meta({ description: 'Name of the app that you want to create.' }),
        redirectUri: z.string().meta({ description: 'The URL to redirect the OAuth app.' }),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
          }),
      }),
    )
    .output(
      z.object({
        application: z
          .object({
            name: z.string().exactOptional(),
            redirectUri: z.string().exactOptional(),
            active: z.boolean().exactOptional(),
            clientId: z.string().exactOptional(),
            clientSecret: z.string().exactOptional(),
            _createdAt: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            _createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _id: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'Name of the app that you want to update.' }),
        redirectUri: z.string().meta({ description: 'The URL to redirect the OAuth app.' }),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
          }),
        appId: z
          .string()
          .meta({
            description:
              "The app ID. The app ID. This is created when you create an app. You can use the <a href='https://developer.rocket.chat/apidocs/get-list-of-oauth-apps' target='_blank'>Get List of OAuth Apps</a> endpoint to get the app ID.",
          }),
      }),
    )
    .output(
      z.object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        redirectUri: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        clientId: z.string().exactOptional(),
        clientSecret: z.string().exactOptional(),
        _createdAt: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _createdBy: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        _updatedBy: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
      z.object({
        oauthApps: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              active: z.boolean().exactOptional(),
              clientId: z.string().exactOptional(),
              clientSecret: z.string().exactOptional(),
              redirectUri: z.string().exactOptional(),
              _createdAt: z.string().exactOptional(),
              _createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
    .input(z.object({ clientId: z.string().exactOptional(), _id: z.string().exactOptional() }))
    .output(
      z.object({
        oauthApp: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            active: z.boolean().exactOptional(),
            clientId: z.string().exactOptional(),
            clientSecret: z.string().exactOptional(),
            redirectUri: z.string().exactOptional(),
            _createdAt: z.string().exactOptional(),
            _createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
    .input(
      z.object({
        appId: z
          .string()
          .meta({
            description: 'The OAuth app ID that you want to delete.',
            examples: ['F7cWZ6mtSyxbCe3RJ'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
}
