import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        type: v.pipe(
          v.string(),
          v.description(
            'The type of integration to create. The possible values are:\r\n* `webhook-incoming`\r\n* `webhook-outgoing`',
          ),
        ),
        username: v.pipe(v.string(), v.description('The username to post this the messages as.')),
        channel: v.pipe(
          v.string(),
          v.description(
            'The channel, group, or @username. The value can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
          ),
          v.metadata({ examples: ['#general'] }),
        ),
        scriptEnabled: v.pipe(v.boolean(), v.description('Whether the script should be enabled.')),
        script: v.optional(
          v.pipe(
            v.string(),
            v.description('The script that is triggered when this integration is triggered.'),
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the integration.')),
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether this integration should be enabled or not.'),
        ),
        alias: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The alias which should be applied to messages when this integration is processed.',
            ),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The logo to apply to the messages that this integration sends. For example, http://res.guggy.com/logo_128.png',
            ),
          ),
        ),
        emoji: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The emoji which should be displayed as the avatar for messages from this integration.',
            ),
            v.metadata({ examples: [':ghost:'] }),
          ),
        ),
        event: v.pipe(
          v.string(),
          v.description(
            '**Required for outgoing integrations.**\n\nThe type of event can be any of the following: \n* `sendMessage`\n* `fileUploaded`\n* `roomArchived`\n* `roomCreated`\n* `roomJoined`\n* `roomLeft`\n* `userCreated`',
          ),
        ),
        urls: v.pipe(
          v.array(v.string()),
          v.description(
            '**Required for outgoing integrations.**\n\nThe urls to call whenever this integration is triggered.',
          ),
        ),
        triggerWords: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is an outgoing integration parameter.\nSpecific words, separated by commas, that should trigger this integration.',
            ),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is an outgoing integration parameter.\nIf your integration requires a special token from the server (API key), use this parameter.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          integration: v.partial(
            v.object({
              type: v.string(),
              username: v.string(),
              channel: v.array(v.string()),
              scriptEnabled: v.boolean(),
              name: v.string(),
              enabled: v.boolean(),
              scriptEngine: v.string(),
              overrideDestinationChannelEnabled: v.boolean(),
              token: v.string(),
              userId: v.string(),
              _createdAt: v.string(),
              _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              _id: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ integrationId: v.string(), createdBy: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          integration: v.partial(
            v.object({
              _id: v.string(),
              type: v.string(),
              username: v.string(),
              channel: v.array(v.string()),
              scriptEnabled: v.boolean(),
              name: v.string(),
              enabled: v.boolean(),
              event: v.string(),
              urls: v.array(v.string()),
              scriptEngine: v.string(),
              userId: v.string(),
              _createdAt: v.string(),
              _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          history: v.array(v.object({})),
          offset: v.pipe(v.number(), v.integer()),
          items: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        integrationId: v.pipe(
          v.string(),
          v.description('The ID of the integration whose history you want to clear.'),
          v.metadata({ examples: ['nvdQuJQ6tE9HRFBzd'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        integrationId: v.pipe(
          v.string(),
          v.description('The ID of the outgoing integration.'),
          v.metadata({ examples: ['nvdQuJQ6tE9HRFBzd'] }),
        ),
        historyId: v.pipe(
          v.string(),
          v.description(
            "The ID of the integration history to replay. Use the <a href='https://developer.rocket.chat/apidocs/get-integration-history' target='_blank'>Get Integration History</a> endpoint to list history entries.",
          ),
          v.metadata({ examples: ['8G2GfBz3prSampleId'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          integrations: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                enabled: v.boolean(),
                username: v.string(),
                alias: v.string(),
                avatar: v.string(),
                name: v.string(),
                triggerWords: v.array(v.string()),
                urls: v.array(v.string()),
                token: v.string(),
                script: v.string(),
                scriptEnabled: v.boolean(),
                impersonateUser: v.boolean(),
                scriptCompiled: v.string(),
                scriptError: v.string(),
                type: v.string(),
                userId: v.string(),
                channel: v.array(v.object({})),
                _createdAt: v.string(),
                _createdBy: v.partial(v.object({ username: v.string(), _id: v.string() })),
                _updatedAt: v.string(),
              }),
            ),
          ),
          offset: v.pipe(v.number(), v.integer()),
          items: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        type: v.pipe(
          v.string(),
          v.description(
            'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the integration.')),
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether this integration should be enabled or not.'),
        ),
        username: v.pipe(v.string(), v.description('The username to post this the messages as.')),
        scriptEnabled: v.pipe(v.boolean(), v.description('Whether the script should be enabled.')),
        channel: v.pipe(
          v.string(),
          v.description(
            'The channel, group, or @username. The values can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
          ),
        ),
        integrationId: v.pipe(v.string(), v.description('The integration ID.')),
        urls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The urls to call whenever this integration is triggered.'),
          ),
        ),
        event: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field is required only for outgoing integrations. \r\nThe type of event can be any of these: `sendMessage`, `fileUploaded`, `roomArchived`, `roomCreated`, `roomJoined`, `roomLeft`, `userCreated`.',
            ),
          ),
        ),
        triggerWords: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specific words, separated by commas, which should trigger this integration.',
            ),
          ),
        ),
        alias: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The alias which should be applied to messages when this integration is processed.',
            ),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.string(),
            v.description('The logo to apply to the messages that this integration sends.'),
            v.metadata({ examples: ['http://res.guggy.com/logo_128.png'] }),
          ),
        ),
        emoji: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The emoji which should be displayed as the avatar for messages from this integration.',
            ),
            v.metadata({ examples: [':ghost:'] }),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If your integration requires a special token from the server (API key), use this parameter.',
            ),
          ),
        ),
        script: v.optional(
          v.pipe(v.string(), v.description('Script triggered when this integration is triggered.')),
        ),
        targetChannel: v.optional(
          v.pipe(v.string(), v.description('The channel where messages will be sent to.')),
        ),
        target_url: v.optional(v.pipe(v.string(), v.description('The target url to set.'))),
      }),
    )
    .output(
      v.partial(
        v.object({
          integration: v.partial(
            v.object({
              _id: v.string(),
              enabled: v.boolean(),
              channel: v.array(v.string()),
              username: v.string(),
              name: v.string(),
              alias: v.string(),
              avatarUrl: v.string(),
              emoji: v.string(),
              scriptEnabled: v.boolean(),
              script: v.string(),
              type: v.string(),
              token: v.string(),
              userId: v.string(),
              _createdAt: v.string(),
              _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              _updatedAt: v.string(),
              _updatedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        integrationId: v.pipe(v.string(), v.description('The integration ID to remove.')),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          integration: v.partial(
            v.object({
              type: v.string(),
              username: v.string(),
              channel: v.boolean(),
              scriptEnabled: v.string(),
              name: v.string(),
              enabled: v.string(),
            }),
          ),
        }),
      ),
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
    .input(v.object({ integrationId: v.string(), token: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        integrationId: v.string(),
        token: v.string(),
        text: v.pipe(v.string(), v.description('The message text to post.')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        name: v.pipe(v.string(), v.description('Name of the app that you want to create.')),
        redirectUri: v.pipe(v.string(), v.description('The URL to redirect the OAuth app.')),
        active: v.pipe(
          v.boolean(),
          v.description(
            'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          application: v.partial(
            v.object({
              name: v.string(),
              redirectUri: v.string(),
              active: v.boolean(),
              clientId: v.string(),
              clientSecret: v.string(),
              _createdAt: v.string(),
              _updatedAt: v.string(),
              _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              _id: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        name: v.pipe(v.string(), v.description('Name of the app that you want to update.')),
        redirectUri: v.pipe(v.string(), v.description('The URL to redirect the OAuth app.')),
        active: v.pipe(
          v.boolean(),
          v.description(
            'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
          ),
        ),
        appId: v.pipe(
          v.string(),
          v.description(
            "The app ID. The app ID. This is created when you create an app. You can use the <a href='https://developer.rocket.chat/apidocs/get-list-of-oauth-apps' target='_blank'>Get List of OAuth Apps</a> endpoint to get the app ID.",
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          _id: v.string(),
          name: v.string(),
          redirectUri: v.string(),
          active: v.boolean(),
          clientId: v.string(),
          clientSecret: v.string(),
          _createdAt: v.string(),
          _updatedAt: v.string(),
          _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
          _updatedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
          success: v.boolean(),
        }),
      ),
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
      v.partial(
        v.object({
          oauthApps: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                active: v.boolean(),
                clientId: v.string(),
                clientSecret: v.string(),
                redirectUri: v.string(),
                _createdAt: v.string(),
                _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                _updatedAt: v.string(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ clientId: v.optional(v.string()), _id: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          oauthApp: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              active: v.boolean(),
              clientId: v.string(),
              clientSecret: v.string(),
              redirectUri: v.string(),
              _createdAt: v.string(),
              _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        appId: v.pipe(
          v.string(),
          v.description('The OAuth app ID that you want to delete.'),
          v.metadata({ examples: ['F7cWZ6mtSyxbCe3RJ'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
}
