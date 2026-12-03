import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiV1SettingsPublic = os
  .route({
    method: 'GET',
    path: '/api/v1/settings.public',
    tags: ['Settings'],
    summary: 'Get Public Settings',
    description:
      'List all public settings. Learn how this can be used in configuring your workspace in this <a href="https://docs.rocket.chat/docs/manage-settings-using-environmental-variables" target="_blank">guide</a>.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed the `fields` and `query` parameters.       |\n|7.0.0            | Added the `_id` query parameter for filtering.|',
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
      '_id?': type('string'),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'settings?': type(type({ '_id?': 'string', 'value?': 'boolean | string' })).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SettingsOauth = os
  .route({
    method: 'GET',
    path: '/api/v1/settings.oauth',
    tags: ['Settings'],
    summary: 'Get OAuth Settings',
    description:
      'Lists the <a href="https://docs.rocket.chat/docs/oauth" target="_blank">login service</a> configurations available to login clients. This public endpoint does not require authentication.\n\nFor SAML, the response contains the stored service configuration but excludes the `secret` object. `hideButtonOnMobile` is `true` for SAML: mobile and desktop apps can open SAML authentication in the system browser and receive the credential through the `rocketchat://auth` link.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Updated `hideButtonOnMobile` for the SAML system-browser login flow. |\n|0.64.0            | Renamed field `appId` to `clientId` and added flag `custom` to indicate whether the OAuth service is customized and fix `id` inconsistence (set all cases to `_id`)       |\n|0.63.0            | Added       |',
  })
  .output(
    type({
      services: type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'clientId?': 'string',
          'buttonLabelText?': 'string',
          'buttonColor?': 'string',
          'buttonLabelColor?': 'string',
          'custom?': 'boolean',
          'service?': 'string',
          'serverURL?': 'string',
          'tokenPath?': 'string',
          'identityPath?': 'string',
          'authorizePath?': 'string',
          'scope?': 'string',
          'loginStyle?': 'string',
          'tokenSentVia?': 'string',
          'identityTokenSentVia?': 'string',
          'usernameField?': 'string',
          'mergeUsers?': 'boolean',
          'hideButtonOnMobile?': type('boolean').describe(
            "Whether mobile clients should hide the service's login button. For SAML, this is always `true`.",
          ),
          'clientConfig?': type({
            'provider?': type('string').describe('The configured SAML provider name.'),
          }).describe('Client configuration for the login service.'),
          'entryPoint?': type('string').describe(
            'The URL where Rocket.Chat sends SAML authentication requests.',
          ),
          'idpSLORedirectURL?': type('string').describe(
            'The identity provider URL where Rocket.Chat sends SAML logout requests.',
          ),
          'usernameNormalize?': "'None' | 'Lowercase'",
          'immutableProperty?': "'Username' | 'EMail'",
          'generateUsername?': 'boolean',
          'debug?': 'boolean',
          'nameOverwrite?': 'boolean',
          'mailOverwrite?': 'boolean',
          'issuer?': type('string').describe('The SAML service provider issuer.'),
          'logoutBehaviour?': "'SAML' | 'Local'",
          'defaultUserRole?': 'string',
          'signatureValidationType?': "'All' | 'Response' | 'Assertion' | 'Either' | 'None'",
          'validateLogoutRequestSignature?': 'boolean',
          'validateLogoutResponseSignature?': 'boolean',
          'userDataFieldMap?': type('string').describe(
            'A JSON string that maps SAML user fields to Rocket.Chat user fields.',
          ),
          'allowedClockDrift?': 'number',
          'channelsAttributeUpdate?': 'boolean',
          'includePrivateChannelsInUpdate?': 'boolean',
          'customAuthnContext?': 'string',
          'authnContextComparison?': "'better' | 'exact' | 'maximum' | 'minimum'",
          'identifierFormat?': 'string',
          'nameIDPolicyTemplate?': 'string',
          'authnContextTemplate?': 'string',
          'authRequestTemplate?': 'string',
          'logoutResponseTemplate?': 'string',
          'logoutRequestTemplate?': 'string',
          'metadataCertificateTemplate?': 'string',
          'metadataTemplate?': 'string',
        }),
      ).array(),
      success: 'true',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Settings = os
  .route({
    method: 'GET',
    path: '/api/v1/settings',
    tags: ['Settings'],
    summary: 'Get Private Settings',
    description:
      'List all private settings. Learn how this can be used in configuring your server in this <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">guide</a>.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed the `fields` and `query` parameters.       |',
  })
  .input(
    type({
      'includeDefaults?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'settings?': type(type({ '_id?': 'string', 'value?': 'boolean | string' })).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Settings = os
  .route({
    method: 'POST',
    path: '/api/v1/settings',
    tags: ['Settings'],
    summary: 'Update Settings in Bulk',
    description:
      'Updates multiple private workspace settings in a single request. \n\nPermission required: `edit-privileged-setting`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.6.0            | Added       |',
  })
  .input(
    type({
      settings: type(
        type(
          type({
            _id: type('string').describe('The unique ID of the setting.'),
            value: type('unknown').describe(
              'The value to set for the setting. The accepted type depends on the setting.',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .describe('The list of settings to update.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SettingsAddCustomOAuth = os
  .route({
    method: 'POST',
    path: '/api/v1/settings.addCustomOAuth',
    tags: ['Settings'],
    summary: 'Add Custom OAuth',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nAdd a <a href="https://docs.rocket.chat/docs/oauth#add-custom-oauth" target="_blank">custom OAuth integration</a> to your workspace. Two-factor authentication is required.\n\nFrom Rocket.Chat 9.0.0, Custom OAuth is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces, where this endpoint returns `error-action-not-allowed`. See <a href="https://docs.rocket.chat/docs/our-plans" target="_blank">Our Plans</a> for details.\n\n**Permission required**:\n- `add-oauth-service`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0            | Added premium plan availability details.       |',
  })
  .input(
    type({
      name: type('string').describe('The name of the custom OAuth method that you want to add.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SettingsRemoveCustomOAuth = os
  .route({
    method: 'POST',
    path: '/api/v1/settings.removeCustomOAuth',
    tags: ['Settings'],
    summary: 'Remove Custom OAuth',
    description:
      'Remove a <a href=" https://docs.rocket.chat/docs/oauth#add-custom-oauth" target="_blank">custom OAuth integration</a> from your workspace. All the `Accounts_OAuth_Custom-<Name>-*` settings of the named service are deleted. This endpoint requires 2FA.\n\nIt replaces the `removeOAuthService` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `add-oauth-service`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
  })
  .input(
    type({
      name: type('string').describe(
        'The name of the custom OAuth service that you want to remove.',
      ),
      '+': 'reject',
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SettingsRefreshOAuthServices = os
  .route({
    method: 'POST',
    path: '/api/v1/settings.refreshOAuthServices',
    tags: ['Settings'],
    summary: 'Refresh OAuth Services',
    description:
      'Reload the workspace <a href=" https://docs.rocket.chat/docs/oauth" target="_blank">OAuth service</a> configurations from the current settings. Use it after adding or removing a custom OAuth service so that the login services are rebuilt. This endpoint takes no body and requires 2FA.\n\nIt replaces the `refreshOAuthService` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `add-oauth-service`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SettingsId = os
  .route({
    method: 'GET',
    path: '/api/v1/settings/{_id}',
    tags: ['Settings'],
    summary: 'Get Setting',
    description:
      'Get details of a setting by ID.\nPermission required: `view-privileged-setting`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
  })
  .input(type({ _id: type('string') }))
  .output(type({ '_id?': 'string', 'value?': 'boolean', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SettingsId = os
  .route({
    method: 'POST',
    path: '/api/v1/settings/{_id}',
    tags: ['Settings'],
    summary: 'Update Setting',
    description:
      "Permission required: `edit-privileged-setting`\n\nThe `_id` of a setting is the first argument of the `RocketChat.settings.add` method used in `Rocket.Chat/packages/rocketchat-lib/server/startup/settings.js` (among other files).\n\nFor example, the following code in `settings.js` file:\n  ```json\n  this.add('Accounts_AllowAnonymousRead', false, {\n    type: 'boolean',\n    public: true  });\n  ```\n  This means that the setting labeled `Allow anonymous read` in the section `Accounts` has `_id` equal to `Accounts_AllowAnonymousRead`. The second argument is the default value (false). The third argument specifies the variable's type and whether it is public, hidden, and so on.\n\n  To set a color, you can send:\n  ```json\n  { value: '<color-code>',\n    editor: 'color' }\n  ```\n\n  And also to trigger a action-button, use:\n  ```json\n  { execute: true }\n  ```\n  ### Changelog\n  | Version      | Description |\n  | ---------------- | ------------|\n  |0.65.0            | Added option to set a color and trigger an action       |\n  |0.42.0            | Added       |",
  })
  .input(
    type({
      _id: type('string'),
      value: type('string').describe('The value to update the setting.'),
      'color?': type('string').describe('The color code to update the setting.'),
      'editor?': type('string').describe(
        'The editor key, with color value. Required, if color was set.',
      ),
      'execute?': type('boolean').describe('To trigger a action-button.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SetupWizardParameters = os
  .route({
    method: 'GET',
    path: '/api/v1/setupWizard.parameters',
    tags: ['Settings'],
    summary: 'Get Setup Wizard Parameters',
    description:
      'Returns the settings used by the setup wizard and whether the workspace is already registered with Rocket.Chat Cloud.\n\nThis endpoint does not require authentication, because the setup wizard runs before the first administrator account exists. \nIf the setup wizard is completed, the endpoint returns a `403` response. \n\nThis endpoint replaces the `getSetupWizardParameters` Realtime API method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
  })
  .output(
    type({
      'settings?': type(
        type({
          '_id?': 'string',
          'type?': 'string',
          'value?': 'unknown',
          'values?': type(type({ 'key?': 'string', 'i18nLabel?': 'string' })).array(),
          'wizard?': type({ 'step?': 'number.integer', 'order?': 'number.integer' }),
        }),
      )
        .array()
        .describe('The settings shown in the setup wizard.'),
      'serverAlreadyRegistered?': type('boolean').describe(
        'Whether the workspace is already registered with Rocket.Chat Cloud.',
      ),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServiceConfigurations = os
  .route({
    method: 'GET',
    path: '/api/v1/service.configurations',
    tags: ['Settings'],
    summary: 'Get OAuth Service Configuration',
    description: 'List out all the active OAuth services configured with details.',
  })
  .output(
    type({
      'configurations?': type(
        type({ '_id?': 'string', 'service?': 'string', 'clientId?': 'string' }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CloudConnectWorkspace = os
  .route({
    method: 'POST',
    path: '/api/v1/cloud.connectWorkspace',
    tags: ['Cloud'],
    summary: 'Connect Workspace to Cloud',
    description:
      'Connect the workspace to <a href="https://docs.rocket.chat/docs/rocketchat-cloud" target="_blank">Rocket.Chat Cloud</a> using a registration token. To get a registration token, refer to [Registration via Token](https://docs.rocket.chat/docs/register-your-workspace#how-to-get-a-token).\n\nPermission required: `manage-cloud`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.7.0            | Added       |',
  })
  .input(
    type({
      token: type('string').describe('The registration token from your Rocket.Chat Cloud account.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CloudManualRegister = os
  .route({
    method: 'POST',
    path: '/api/v1/cloud.manualRegister',
    tags: ['Cloud'],
    summary: 'Manual Cloud Register',
    description:
      'Manually register a workspace on <a href="https://docs.rocket.chat/docs/rocketchat-cloud" target="_blank">Rocket.Chat Cloud</a>.\nPermission required: `register-on-cloud`.',
  })
  .input(type({ cloudBlob: type('string').describe('Enter the workspace deployment ID.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CloudRegistrationStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/cloud.registrationStatus',
    tags: ['Cloud'],
    summary: 'Get Workspace Registration Status',
    description:
      "Returns the workspace's current Rocket.Chat Cloud registration status. \n\nPermission required: `manage-cloud`.",
  })
  .output(
    type({
      'registrationStatus?': type({
        'workspaceRegistered?': type('boolean').describe(
          'Whether the workspace has an active Cloud Client ID and Secret configured.',
        ),
        'workspaceId?': type('string').describe("The workspace's Rocket.Chat Cloud ID."),
        'uniqueId?': type('string').describe("The workspace's unique installation ID."),
        'token?': 'string',
        'email?': type('string').describe(
          'The registered organization email on Rocket.Chat Cloud.',
        ),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CloudWorkspaceRegisterData = os
  .route({
    method: 'GET',
    path: '/api/v1/cloud.workspaceRegisterData',
    tags: ['Cloud'],
    summary: 'Get Workspace Registration Data',
    description:
      'Returns the workspace registration payload used to register the workspace with Rocket.Chat Cloud offline. The `registerData` value is a base64-encoded JSON string.\n\nPermission required: `manage-cloud`.\n\nThis endpoint replaces the `cloud:getWorkspaceRegisterData` Realtime API method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
  })
  .output(
    type({
      'registerData?': type('string').describe(
        'The base64-encoded workspace registration payload.',
      ),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DnsResolveTxt = os
  .route({
    method: 'POST',
    path: '/api/v1/dns.resolve.txt',
    tags: ['DNS'],
    summary: 'Resolve DNS Text Records',
    description: 'Resolves DNS text records (TXT records) for a hostname.',
  })
  .input(type({ url: type('string') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DnsResolveSrv = os
  .route({
    method: 'POST',
    path: '/api/v1/dns.resolve.srv',
    tags: ['DNS'],
    summary: 'Resolve DNS URL Records',
    description: 'Resolves DNS URL records for a hostname.',
  })
  .input(type({ url: type('string') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1E2eFetchMyKeys = os
  .route({
    method: 'GET',
    path: '/api/v1/e2e.fetchMyKeys',
    tags: ['E2E'],
    summary: 'Get E2E Keys',
    description: 'Retrieves E2E keys of logged in user.',
  })
  .output(type({ 'public_key?': 'string', 'private_key?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1E2eGetUsersOfRoomWithoutKey = os
  .route({
    method: 'GET',
    path: '/api/v1/e2e.getUsersOfRoomWithoutKey',
    tags: ['E2E'],
    summary: 'Get Users of Room Without E2E key',
    description: 'Retrieves user IDs Of room without E2E key.',
  })
  .input(type({ rid: type('string') }))
  .output(
    type({
      'users?': type(type({ '_id?': 'string', 'e2e?': type({ 'public_key?': 'string' }) })).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1E2eSetRoomKeyID = os
  .route({
    method: 'POST',
    path: '/api/v1/e2e.setRoomKeyID',
    tags: ['E2E'],
    summary: 'Set Room E2E Key',
  })
  .input(
    type({
      rid: type('string').describe('The room ID.'),
      keyID: type('string').describe(
        'The key that you want to set for the room. Enter a unique string.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1E2eSetUserPublicAndPrivateKeys = os
  .route({
    method: 'POST',
    path: '/api/v1/e2e.setUserPublicAndPrivateKeys',
    tags: ['E2E'],
    summary: 'Set User Key',
  })
  .input(
    type({
      public_key: type('string').describe('Enter a unique string as your public key.'),
      private_key: type('string').describe('Enter a unique string as your private key.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1E2eUpdateGroupKey = os
  .route({
    method: 'POST',
    path: '/api/v1/e2e.updateGroupKey',
    tags: ['E2E'],
    summary: 'Update User E2E Key in Room',
  })
  .input(
    type({
      uid: type('string').describe('The user ID whose key you want to update.'),
      rid: type('string').describe('The room ID.'),
      key: type('string').describe('The updated key.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1E2eRequestSubscriptionKeys = os
  .route({
    method: 'POST',
    path: '/api/v1/e2e.requestSubscriptionKeys',
    tags: ['E2E'],
    summary: 'Request Subscription Keys',
    description:
      'Requests the E2E encryption keys for the rooms the authenticated user is subscribed to. Other room members are notified to share their keys with the requesting user. This endpoint replaces the `e2e.requestSubscriptionKeys` DDP method, which was removed in 9.0.0. \n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 8.6.0   | Added       |',
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1E2eAcceptSuggestedGroupKey = os
  .route({
    method: 'POST',
    path: '/api/v1/e2e.acceptSuggestedGroupKey',
    tags: ['E2E'],
    summary: 'Accept Suggested Group Key',
    description:
      "Accepts the E2E group key that another room member suggested for the authenticated user in an encrypted room. The suggested key becomes the user's room key, and the user is removed from the room's queue of users waiting for a key. If the user has no previous room keys, the suggested previous room keys are also saved.\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 6.0.0   | Added       |",
  })
  .input(type({ rid: type('string').describe('The room ID.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1E2eRejectSuggestedGroupKey = os
  .route({
    method: 'POST',
    path: '/api/v1/e2e.rejectSuggestedGroupKey',
    tags: ['E2E'],
    summary: 'Reject Suggested Group Key',
    description:
      "Rejects the E2E group key that another room member suggested for the authenticated user in an encrypted room. The suggested key and suggested previous room keys are discarded, and the user is added back to the room's queue of users waiting for a key.\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 6.0.0   | Added       |",
  })
  .input(type({ rid: type('string').describe('The room ID.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1E2eFetchUsersWaitingForGroupKey = os
  .route({
    method: 'GET',
    path: '/api/v1/e2e.fetchUsersWaitingForGroupKey',
    tags: ['E2E'],
    summary: 'Get Users Waiting for Group Key',
    description:
      "Retrieves, for each of the specified encrypted rooms, the members who are waiting for the room's E2E key and have an E2E public key. Members who already have a room key or a suggested key are not returned, and the authenticated user is excluded. Up to 50 users are returned per room, and rooms with no waiting users are left out of the response.\n\nIf E2E encryption is disabled in the workspace, `usersWaitingForE2EKeys` is an empty object.\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 6.10.0  | Added       |",
  })
  .input(
    type({
      roomIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      'usersWaitingForE2EKeys?': type({
        '[string]': type(type({ '_id?': 'string', 'public_key?': 'string' })).array(),
      }).describe(
        "An object keyed by room ID. Each value lists the users waiting for that room's key.",
      ),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1E2eProvideUsersSuggestedGroupKeys = os
  .route({
    method: 'POST',
    path: '/api/v1/e2e.provideUsersSuggestedGroupKeys',
    tags: ['E2E'],
    summary: 'Provide Suggested Group Keys to Users',
    description:
      "Suggests E2E group keys to members of encrypted rooms who are waiting for a key. For each room, list the users and the room key encrypted with each user's public key. Each user then accepts or rejects the suggested key. The users are removed from the room's queue of users waiting for a key.\n\nRooms that the authenticated user can't access are skipped, and users who aren't members of a room are ignored. If E2E encryption is disabled in the workspace, the request succeeds without making any changes.\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 6.10.0  | Added       |",
  })
  .input(
    type({
      usersSuggestedGroupKeys: type({
        '[string]': type(
          type({
            _id: type('string').describe('The ID of the user to suggest the key to.'),
            key: type('string').describe("The room key, encrypted with the user's E2E public key."),
            'oldKeys?': type(
              type({
                'e2eKeyId?': type('string').describe('The ID of the previous room key.'),
                'ts?': type('string').describe(
                  'The date and time the key was replaced, as an ISO 8601 string.',
                ),
                'E2EKey?': type('string').describe(
                  "The previous room key, encrypted with the user's E2E public key.",
                ),
              }),
            )
              .array()
              .describe(
                "Optional. The room's previous keys, encrypted for the user, so the user can read older messages.",
              ),
          }),
        ).array(),
      }).describe(
        'An object keyed by room ID. Each value is an array of the users to suggest a key to in that room.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1E2eResetRoomKey = os
  .route({
    method: 'POST',
    path: '/api/v1/e2e.resetRoomKey',
    tags: ['E2E'],
    summary: 'Reset Room E2E Key',
    description:
      "Resets the E2E key of an encrypted room. For every member who has a key for the room, the current key is moved to their previous room keys, and the latest 10 previous keys are kept. Members other than the authenticated user are added to the room's queue of users waiting for the new key, up to 50 members. The new key is set for the authenticated user.\n\nThe authenticated user must have E2E keys, and the room must already be encrypted. Only one reset can run for a room at a time.\n\nPermission required: `toggle-room-e2e-encryption`\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 8.3.0   | The `403` response returns `error-not-allowed` instead of `unauthorized` |\n| 7.0.0   | Added       |",
  })
  .input(
    type({
      rid: type('string').describe('The room ID.'),
      e2eKey: type('string').describe(
        "The new room key, encrypted with the authenticated user's E2E public key.",
      ),
      e2eKeyId: type('string').describe('The ID of the new room key.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UploadImportFile = os
  .route({
    method: 'POST',
    path: '/api/v1/uploadImportFile',
    tags: ['Import'],
    summary: 'Upload Import File',
    description:
      'This endpoint takes in the binary content of the imported file, along with additional information about its content, and stores it in a buffer. Permission required: `run-import`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
  })
  .input(
    type({
      binaryContent: type('string').describe('The uploaded file.'),
      importerKey: type('string').describe(
        'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
      ),
      fileName: type('string').describe('The name of the file to be imported.'),
      contentType: type('string').describe(
        'The imported file [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types).',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadPublicImportFile = os
  .route({
    method: 'POST',
    path: '/api/v1/downloadPublicImportFile',
    tags: ['Import'],
    summary: 'Download Public Import File',
    description:
      'Download the public import file.\nPermission required: `run-import`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
  })
  .input(
    type({
      fileUrl: type('string').describe(
        'The url of the file. It must start with `http` or `https`.',
      ),
      importerKey: type('string').describe(
        'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1StartImport = os
  .route({
    method: 'POST',
    path: '/api/v1/startImport',
    tags: ['Import'],
    summary: 'Start Import',
    description:
      'Triggers the process of importing users, rooms and messages to the workspace.\nPermission required: `run-import`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.0.0            | Remove required extra data from `users` and `channels` parameters. Use only record ID of the users or channels.   |\n|3.0.0            | Added       |',
  })
  .input(
    type({
      input: type({
        users: type({
          'all?': type('boolean').describe('Set to `true` to import all users.'),
          'list?': type('string[]').describe(
            'When `all` is false, list the record IDs of users to be imported.',
          ),
        }).describe('An object of the users to be imported. If `all` is true, `list` is ignored.'),
        channels: type({
          'all?': type('boolean').describe('Set to `true` to import all channels.'),
          'list?': type('string[]').describe(
            'When `all` is false, list the record IDs of channels to be imported.',
          ),
        }).describe('An object of the channels to import. If `all` is true, `list` is ignored.'),
      }).describe('The input object contains two arrays: `users` and `channels`.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GetImportFileData = os
  .route({
    method: 'GET',
    path: '/api/v1/getImportFileData',
    tags: ['Import'],
    summary: 'Get Import File Data',
    description:
      'Get the import file data.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
  })
  .output(
    type({
      'users?': type(type({})).array(),
      'channels?': type(type({})).array(),
      'message_count?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GetImportProgress = os
  .route({
    method: 'GET',
    path: '/api/v1/getImportProgress',
    tags: ['Import'],
    summary: 'Get Import Progress',
    description:
      'Get the progress of the import.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
  })
  .output(
    type({
      'key?': 'string',
      'name?': 'string',
      'step?': 'string',
      'count?': type({ 'completed?': 'number.integer', 'total?': 'number.integer' }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GetLatestImportOperations = os
  .route({
    method: 'GET',
    path: '/api/v1/getLatestImportOperations',
    tags: ['Import'],
    summary: 'Get Latest Import Operations',
    description:
      'Get latests import operations.\nPermission required: `view-import-operations`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
  })
  .output(
    type(
      type({
        '_id?': 'string',
        'type?': 'string',
        'importerKey?': 'string',
        'ts?': 'number.integer',
        'status?': 'string',
        'valid?': 'boolean',
        'user?': 'string',
        '_updatedAt?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadPendingFiles = os
  .route({
    method: 'POST',
    path: '/api/v1/downloadPendingFiles',
    tags: ['Import'],
    summary: 'Download Pending Files',
    description:
      'Dowbload pending files.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
  })
  .output(type({ 'success?': 'boolean', 'count?': 'number.integer' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadPendingAvatars = os
  .route({
    method: 'POST',
    path: '/api/v1/downloadPendingAvatars',
    tags: ['Import'],
    summary: 'Download Pending Avatars',
    description:
      'Download pending avatars from the import.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
  })
  .output(type({ 'success?': 'boolean', 'count?': 'number.integer' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GetCurrentImportOperation = os
  .route({
    method: 'GET',
    path: '/api/v1/getCurrentImportOperation',
    tags: ['Import'],
    summary: 'Get Current Import Operations',
    description:
      'Get the current import operation.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
  })
  .output(
    type({
      'success?': 'boolean',
      'operation?': type({
        '_id?': 'string',
        'type?': 'string',
        'importerKey?': 'string',
        'ts?': 'number.integer',
        'status?': 'string',
        'valid?': 'boolean',
        'user?': 'string',
        '_updatedAt?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ImportersList = os
  .route({
    method: 'GET',
    path: '/api/v1/importers.list',
    tags: ['Import'],
    summary: 'Get List of Imports',
    description:
      'Use this endpoint to view the list of imports in the workspace. Permission required: `run-import`',
  })
  .output(type(type({ 'key?': 'string', 'name?': 'string' })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportNew = os
  .route({
    method: 'POST',
    path: '/api/v1/import.new',
    tags: ['Bulk User Import'],
    summary: 'Create New Import Operation',
    description:
      'Creates a new import operation; if an operation was already running, it will be aborted. Any data from previous imports will be cleared automatically.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |',
  })
  .output(
    type({
      'operation?': type({
        '_id?': 'string',
        'type?': 'string',
        'importerKey?': 'string',
        'ts?': 'string',
        'status?': 'string',
        'valid?': 'boolean',
        'user?': 'string',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportAddUsers = os
  .route({
    method: 'POST',
    path: '/api/v1/import.addUsers',
    tags: ['Bulk User Import'],
    summary: 'Add Users',
    description:
      'Adds user data to the import staging area. It requires the current import operation status to be either `new` or `ready`. If successful, it changes the operation state to `ready`.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |',
  })
  .input(
    type({
      'users?': type(
        type({
          'username?': type('string').describe('The user name.'),
          emails: type('string[]').describe('The user email addresses.'),
          importIds: type('string[]').describe('A list of IDs that can identify the user.'),
          'name?': type('string').describe("The user's display name."),
          'password?': type('string').describe('A password to assign to this user.'),
          'utcOffset?': type('number').describe(
            "The user's timezone, in number of hours relative to UTC.",
          ),
          'roles?': type('string[]').describe('A list of roles to assign to the user'),
          'type?': type('string').describe('The user type, must be either "user" or "bot".'),
          'bio?': type('string').describe("The user's profile bio."),
          'deleted?': type('boolean').describe('Was the user deleted from the previous system?'),
          'avatarUrl?': type('string').describe("A URL pointing to the user's avatar picture."),
        }),
      ).array(),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportRun = os
  .route({
    method: 'POST',
    path: '/api/v1/import.run',
    tags: ['Bulk User Import'],
    summary: 'Run Import Operation',
    description:
      "Process the data from the current import operation, creating the users on Rocket.Chat. It requires the current import operation state to be `ready` and it changes the operation state to `importing`. It will return success if the conditions to start the process are met, without waiting for the import to finish.\nPermission required: `run-import`\n\n1. If a user can not be imported successfully it'll be flagged but the operation will not stop.\n2. If a user's email or username is already in use, it will not be created.\n3. Only the users that were imported successfully will be removed from the staging area.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |",
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ImportStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/import.status',
    tags: ['Bulk User Import'],
    summary: 'Get Import Operation Status',
    description:
      'Get the status of the current import operation.Permission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |',
    successDescription:
      'The following operation statuses are possible for the operation:\n  * `none`: No import operation was ever created.\n  * `new`: An operation was created but no data was added to it.\n  * `loading`: A traditional importer is currently loading data from a file to the import operation.\n  * `ready`: An operation was created and has data ready to import.\n  * `importing`: The import operation is running and the users are being created.\n  * `error`: An error caused the operation to stop running.\n  * `canceled`: The operation was interrupted by an administrator.\n  * `done`: The operation was completed successfully.\n\n  Note the following points:\n    1. The operation is considered successful if it processes every user in the staging area, even if no user is imported.\n    2. You can check how many users have been imported or failed to import with the `operation.count.completed` and `operation.count.error` attributes.\n    3. The data from users that failed to import will remain in the staging area after the operation is complete.\n    4. While the operation is running, the values on `operation.count` are only updated once after every 50 users are processed.',
  })
  .output(
    type({
      'state?': 'string',
      'operation?': type({
        '_id?': 'string',
        'type?': 'string',
        'importerKey?': 'string',
        'ts?': 'string',
        'status?': 'string',
        'valid?': 'boolean',
        'user?': 'string',
        '_updatedAt?': 'string',
        'count?': type({ 'total?': 'number.integer', 'users?': 'number.integer' }),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportClear = os
  .route({
    method: 'POST',
    path: '/api/v1/import.clear',
    tags: ['Bulk User Import'],
    summary: 'Abort Import Operation',
    description:
      'Abort any import operation currently in progress. Clear any remaining data that may have been left by any previous operation.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |',
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InstancesGet = os
  .route({
    method: 'GET',
    path: '/api/v1/instances.get',
    tags: ['Instances'],
    summary: 'Get Instances',
    description:
      'Get the instances running for the workspace. Permission required: `view-statistics`',
  })
  .output(
    type({
      'instances?': type(
        type({
          'address?': 'string',
          'currentStatus?': type({
            'connected?': 'boolean',
            'lastHeartbeatTime?': 'number.integer',
            'local?': 'boolean',
          }),
          'instanceRecord?': type({
            '_id?': 'string',
            '_createdAt?': 'string',
            '_updatedAt?': 'string',
            'extraInformation?': type({
              'host?': 'string',
              'port?': 'string',
              'tcpPort?': 'number.integer',
              'os?': type({
                'type?': 'string',
                'platform?': 'string',
                'arch?': 'string',
                'release?': 'string',
                'uptime?': 'number',
                'loadavg?': 'number[]',
                'totalmem?': 'number.integer',
                'freemem?': 'number.integer',
                'cpus?': 'number.integer',
              }),
              'nodeVersion?': 'string',
              'conns?': 'number.integer',
            }),
            'name?': 'string',
            'pid?': 'number.integer',
          }),
          'broadcastAuth?': 'boolean',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ModerationReportsByUsers = os
  .route({
    method: 'GET',
    path: '/api/v1/moderation.reportsByUsers',
    tags: ['Moderation'],
    summary: 'Get Reported Messages',
    description:
      'Retrieves all the reported messages grouped by users.\nPermission required: `view-moderation-console`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
  })
  .input(
    type({
      'oldest?': type('string'),
      'latest?': type('string'),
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
      'reports?': type(
        type({
          'rooms?': type(
            type({ '_id?': 'string', 't?': 'string', 'federated?': 'boolean' }),
          ).array(),
          'count?': 'number.integer',
          'message?': 'string',
          'msgId?': 'string',
          'ts?': 'string',
          'username?': 'string',
          'name?': 'string',
          'userId?': 'string',
          'isUserDeleted?': 'boolean',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ModerationUserReportedMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/moderation.user.reportedMessages',
    tags: ['Moderation'],
    summary: "Get User's Reported Messages",
    description:
      'Retrieve all reported messages of a user.\nPermission required: `view-moderation-console`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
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
      'sort?': type('unknown'),
      userId: type('string'),
    }),
  )
  .output(
    type({
      'user?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
      'messages?': type(
        type({
          '_id?': 'string',
          'message?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
          }),
          'room?': type({ '_id?': 'string', 't?': 'string' }),
          'ts?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'total?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ModerationReports = os
  .route({
    method: 'GET',
    path: '/api/v1/moderation.reports',
    tags: ['Moderation'],
    summary: 'Get Reports of a Message',
    description:
      'Retrieve all the reports of a single message. A message can have many reports.\nPermission required: `view-moderation-console`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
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
      'sort?': type('unknown'),
      msgId: type('string'),
    }),
  )
  .output(
    type({
      'reports?': type(
        type({
          '_id?': 'string',
          'description?': 'string',
          'reportedBy?': type({
            '_id?': 'string',
            'username?': 'string',
            'name?': 'string',
            'createdAt?': 'string',
          }),
          'room?': type({ '_id?': 'string', 't?': 'string' }),
          'ts?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ModerationReportInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/moderation.reportInfo',
    tags: ['Moderation'],
    summary: 'Get Report Information',
    description:
      'Get more details of a single report.\nPermission required: `view-moderation-console`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
  })
  .input(type({ reportId: type('string') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ModerationDismissReports = os
  .route({
    method: 'POST',
    path: '/api/v1/moderation.dismissReports',
    tags: ['Moderation'],
    summary: 'Dismiss Reports',
    description:
      'You can dismiss all the reports of a particular user by the `userId`. You can also dismiss the report of a message by the `msgId`.\nPermission required: `manage-moderation-actions`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
  })
  .input(
    type({
      'userId?': type('string').describe(
        'The ID of the user whose reports to dismiss. This parameter is required if `msgId` is not provided.',
      ),
      'msgId?': type('string').describe(
        'The ID of the message which reports to dismiss. This parameter is required if `userId` is not provided.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ModerationUserDeleteReportedMessages = os
  .route({
    method: 'POST',
    path: '/api/v1/moderation.user.deleteReportedMessages',
    tags: ['Moderation'],
    summary: 'Delete Reported Messages of a User',
    description:
      'Delete all the reports of messages that belongs to user. Permission required: `manage-moderation-actions`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
  })
  .input(type({ userId: type('string').describe('The ID of the user whose reports to dismiss.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ModerationDismissUserReports = os
  .route({
    method: 'POST',
    path: '/api/v1/moderation.dismissUserReports',
    tags: ['Moderation'],
    summary: 'Dismiss User Reports',
    description:
      'Dismiss a specific reported user from the list of reported users. Permission required: `manage-moderation-actions`',
  })
  .input(
    type({
      userId: type('string').describe(
        'Enter the user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
      ),
      'reason?': type('string').describe('Enter a reason for dismissing the reported user.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ModerationUserReportsByUserId = os
  .route({
    method: 'GET',
    path: '/api/v1/moderation.user.reportsByUserId',
    tags: ['Moderation'],
    summary: 'Get User Reports by User ID',
    description:
      "Get the details of a specific user's reports. Permission required: `view-moderation-console`",
  })
  .input(type({ userId: type('string') }))
  .output(
    type({
      'user?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'username?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'roles?': 'string[]',
        'active?': 'boolean',
        'name?': 'string',
        'avatarETag?': 'string',
      }),
      'reports?': type(
        type({
          '_id?': 'string',
          'description?': 'string',
          'reportedBy?': type({
            '_id?': 'string',
            'name?': 'string',
            'username?': 'string',
            'createdAt?': 'string',
          }),
          'reportedUser?': type({
            '_id?': 'string',
            'createdAt?': 'string',
            'username?': 'string',
            'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
            'name?': 'string',
          }),
          'ts?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'total?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ModerationUserReports = os
  .route({
    method: 'GET',
    path: '/api/v1/moderation.userReports',
    tags: ['Moderation'],
    summary: 'Get Reported Users',
    description: 'Get the list of reported users. Permission required: `view-moderation-console`',
  })
  .output(
    type({
      'reports?': type(
        type({
          'count?': 'number.integer',
          'reportedUser?': type({
            '_id?': 'string',
            'createdAt?': 'string',
            'username?': 'string',
            'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
            'name?': 'string',
          }),
          'ts?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SessionsList = os
  .route({
    method: 'GET',
    path: '/api/v1/sessions/list',
    tags: ['Device Management'],
    summary: 'Get Current User Sessions',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves all sessions of the authenticated user making the request.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0            | Added       |',
  })
  .input(
    type({
      'filter?': type('string'),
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
      'sessions?': type(
        type({
          'sessionId?': 'string',
          'userId?': 'string',
          'device?': type({
            'type?': 'string',
            'name?': 'string',
            'longVersion?': 'string',
            'os?': type({ 'name?': 'string', 'version?': 'string' }),
            'version?': 'string',
          }),
          'host?': 'string',
          'ip?': 'string',
          'loginAt?': 'string',
          '_id?': 'string',
          'current?': type('boolean').describe(
            'Whether the session belongs to the device making the request.',
          ),
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SessionsListAll = os
  .route({
    method: 'GET',
    path: '/api/v1/sessions/list.all',
    tags: ['Device Management'],
    summary: 'Get All User Sessions',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the sessions of all users on the workspace. This endpoint requires 2FA.\nPermission required: `view-device-management`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.0.0         | Added       |',
  })
  .input(
    type({
      'filter?': type('string'),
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
      'sessions?': type(
        type({
          'sessionId?': 'string',
          'userId?': 'string',
          'device?': type({
            'type?': 'string',
            'name?': 'string',
            'longVersion?': 'string',
            'os?': type({ 'name?': 'string', 'version?': 'string' }),
            'version?': 'string',
          }),
          'host?': 'string',
          'ip?': 'string',
          'loginAt?': 'string',
          '_user?': type({ 'username?': 'string', 'name?': 'string' }),
          '_id?': 'string',
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SessionsInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/sessions/info',
    tags: ['Device Management'],
    summary: 'Get Current User Session Information',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve session information for sessions owned by the authenticated user. This endpoint provides detailed information about the user\'s sessions on the workspace. It does not grant access to the session information of other users on the workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0            | Added       |',
  })
  .input(type({ sessionId: type('string') }))
  .output(
    type({
      '_id?': 'string',
      'type?': 'string',
      'sessionId?': 'string',
      'instanceId?': 'string',
      'loginToken?': 'string',
      'ip?': 'string',
      'host?': 'string',
      'device?': type({
        'type?': 'string',
        'name?': 'string',
        'longVersion?': 'string',
        'os?': type({ 'name?': 'string', 'version?': 'string' }),
        'version?': 'string',
      }),
      'userId?': 'string',
      'roles?': 'string[]',
      'mostImportantRole?': 'string',
      'loginAt?': 'string',
      'day?': 'number.integer',
      'month?': 'number.integer',
      'year?': 'number.integer',
      'searchTerm?': 'string',
      'createdAt?': 'string',
      '_updatedAt?': 'string',
      'closedAt?': 'string',
      'lastActivityAt?': 'string',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SessionsInfoAdmin = os
  .route({
    method: 'GET',
    path: '/api/v1/sessions/info.admin',
    tags: ['Device Management'],
    summary: 'Get Session Information',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve session information for any session on the workspace, regardless of the session owner. This endpoint allows authorized users to access session details across the workspace and requires 2FA.\nPermission required: `view-device-management`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.0.0         | Added       |',
  })
  .input(type({ sessionId: type('string') }))
  .output(
    type({
      'sessionId?': 'string',
      'userId?': 'string',
      'device?': type({
        'type?': 'string',
        'name?': 'string',
        'longVersion?': 'string',
        'os?': type({ 'name?': 'string', 'version?': 'string' }),
        'version?': 'string',
      }),
      'host?': 'string',
      'ip?': 'string',
      'loginAt?': 'string',
      '_user?': type({ 'name?': 'string', 'username?': 'string' }),
      '_id?': 'string',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SessionsLogoutMe = os
  .route({
    method: 'POST',
    path: '/api/v1/sessions/logout.me',
    tags: ['Device Management'],
    summary: 'Logout Current User Session',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nThis endpoint allows an authenticated user to log out of any of their sessions on the workspace. It is designed specifically for the user to terminate their sessions and cannot be used to log out sessions belonging to other users on the workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0            | Added       |',
  })
  .input(type({ sessionId: type('string').describe('The session ID.') }))
  .output(type({ 'sessionId?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SessionsLogout = os
  .route({
    method: 'POST',
    path: '/api/v1/sessions/logout',
    tags: ['Device Management'],
    summary: 'Logout Session',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nThis endpoint allows an authorized user to log out other user\'s session on the workspace and requires 2FA. It provides the capability to terminate sessions of other users, ensuring workspace security and management.\n\nPermission required: `logout-device-management`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.0.0         | Added       |',
  })
  .input(type({ sessionId: type('string').describe('The session ID.') }))
  .output(type({ 'sessionId?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PwGetPolicy = os
  .route({
    method: 'GET',
    path: '/api/v1/pw.getPolicy',
    tags: ['Password policy'],
    summary: 'Get Password Policy',
    description:
      'Get the current [password policy](https://docs.rocket.chat/v1/docs/accounts#password-policy) for users in your workspace.\nThe `pw.getPolicyReset` endpoint has been removed from 7.0. Use this endpoint instead.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoConferenceCapabilities = os
  .route({
    method: 'GET',
    path: '/api/v1/video-conference.capabilities',
    tags: ['Video Conference'],
    summary: 'Get Video Conference Capabilities',
    description:
      'Get details on the video call capabilities, such as the name of the provider, and whether Rocket.Chat can control the microphone and camera state. This endpoint is used for the video conference system to dynamically adapt the UI based on provider capabilities, ensuring users only see controls that are actually supported by the configured video conference provider.\n\nRate limiting: 3 requests per 1000ms',
  })
  .output(
    type({
      'providerName?': 'string',
      'capabilities?': type({ 'mic?': 'boolean', 'cam?': 'boolean', 'title?': 'boolean' }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoConferenceList = os
  .route({
    method: 'GET',
    path: '/api/v1/video-conference.list',
    tags: ['Video Conference'],
    summary: 'Get List of Video Conferences',
    description:
      'Use this endpoint to get the list of video calls for a specific room. Rate limiting: 3 requests per 1000ms.',
  })
  .input(
    type({
      roomId: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'data?': type(
        type({
          '_id?': 'string',
          'type?': 'string',
          'users?': type(
            type({
              '_id?': 'string',
              'username?': 'string',
              'name?': 'string',
              'avatarETag?': 'string',
              'ts?': 'string',
            }),
          ).array(),
          'messages?': type({ 'started?': 'string' }),
          'status?': 'number.integer',
          'anonymousUsers?': 'number.integer',
          'createdAt?': 'string',
          'providerName?': 'string',
          'ringing?': 'boolean',
          'title?': 'string',
          'rid?': 'string',
          'createdBy?': type({ '_id?': 'string', 'name?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
          'url?': 'string',
          'endedAt?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoConferenceInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/video-conference.info',
    tags: ['Video Conference'],
    summary: 'Get Video Conference Details',
    description:
      "Get details about a specific video conference. Rate limiting: 15 requests per 3000ms.\n\nYou must be a member of the conference or have access to the conference's room or discussion. The `chatAccess` object lists the members who cannot read the call chat; use `video-conference.share-chat` to give them access.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added `chatAccess` and member status fields in `users`. |",
  })
  .input(type({ callId: type('string') }))
  .output(
    type({
      '_id?': 'string',
      'type?': 'string',
      'users?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'name?': 'string',
          'avatarETag?': 'string',
          'ts?': type('string').describe('When the user became a member of the conference.'),
          'joined?': type('boolean').describe('Whether the member joined the call.'),
          'joinedAt?': 'string',
          'declined?': type('boolean').describe(
            'Whether the member declined the call. A member can decline and join later.',
          ),
          'declinedAt?': 'string',
          'leftAt?': type('string').describe(
            'When the member last left the call. Cleared if the member rejoins.',
          ),
          'leftReason?': type("'reported' | 'timeout'").describe(
            "How the departure was recorded. `reported` means the member's client reported it; `timeout` means the member's presence heartbeat stopped.",
          ),
          'lastSeenAt?': 'string',
          'ringingAt?': type('string').describe('When the member was last rung.'),
        }),
      ).array(),
      'messages?': type({ 'started?': 'string' }),
      'status?': 'number.integer',
      'anonymousUsers?': 'number.integer',
      'createdAt?': 'string',
      'providerName?': 'string',
      'ringing?': 'boolean',
      'title?': 'string',
      'rid?': 'string',
      'createdBy?': type({ '_id?': 'string', 'name?': 'string', 'username?': 'string' }),
      '_updatedAt?': 'string',
      'url?': 'string',
      'capabilities?': type({
        'mic?': 'boolean',
        'cam?': 'boolean',
        'title?': 'boolean',
        'persistentChat?': 'boolean',
        'embedded?': type('boolean').describe(
          'Whether the provider renders the call embedded in Rocket.Chat instead of opening an external URL.',
        ),
      }),
      'chatAccess?': type({
        'rid?': type('string').describe(
          "The ID of the room that holds the call chat, either the conference's room or its discussion.",
        ),
        'name?': type('string').describe('The display name of that room.'),
        'type?': type('string').describe('The room type.'),
        'membersWithoutAccess?': type('string[]').describe(
          'The user IDs of conference members who cannot read the call chat.',
        ),
        'canInvite?': type('boolean').describe(
          'Whether the room can take new members. When `false`, use the `discussion` mode of `video-conference.share-chat`.',
        ),
      }).describe('Where the call chat is and which conference members cannot read it.'),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoConferenceProviders = os
  .route({
    method: 'GET',
    path: '/api/v1/video-conference.providers',
    tags: ['Video Conference'],
    summary: 'Get Video Conference Providers',
    description:
      'Get the list of available video conference providers in your workspace, regardless of their active status. Rate limiting: 3 requests per 1000ms.',
  })
  .output(
    type({
      'data?': type(type({ 'key?': 'string', 'label?': 'string' })).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoConferenceStart = os
  .route({
    method: 'POST',
    path: '/api/v1/video-conference.start',
    tags: ['Video Conference'],
    summary: 'Start Video Conference',
    description:
      'Use this endpoint to begin a video call in a specific room. Rate limiting: 3 requests per 60000ms. Permission required: `call-management`.',
  })
  .input(
    type({
      roomId: type('string').describe('Enter the room ID where you want to start the video call.'),
      'title?': type('string').describe('Enter a title for the video call.'),
      'allowRinging?': type('boolean').describe(
        'Whether to enable ringing for direct calls (requires `videoconf-ring-users` permission; by default admin, users, moderators, and owners have this permission).',
      ),
    }),
  )
  .output(
    type({
      'data?': type({
        'type?': 'string',
        'callId?': 'string',
        'rid?': 'string',
        'providerName?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoConferenceJoin = os
  .route({
    method: 'POST',
    path: '/api/v1/video-conference.join',
    tags: ['Video Conference'],
    summary: 'Join a Video Conference',
    description:
      "Join a specific video conference. Rate limiting: 2 requests per 5000ms. This endpoint also allows anonymous access for guest users.\n\nMembers of the conference can join it even without access to the conference's room. For providers that render the call embedded in Rocket.Chat, `url` is returned empty.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added `callId` and `rid`, and an empty `url` for embedded providers. |",
  })
  .input(
    type({
      callId: type('string').describe('Enter the video conference call ID that you want to join.'),
      'state?': type({
        'mic?': type('boolean').describe('Whether the microphone starts muted or unmuted.'),
        'cam?': type('boolean').describe('Whether the camera starts enabled or disabled.'),
      }).describe('Object containing initial device states.'),
    }),
  )
  .output(
    type({
      'url?': type('string').describe(
        'The URL to open the call. Empty for providers that render the call embedded in Rocket.Chat.',
      ),
      'providerName?': 'string',
      'callId?': type('string').describe('The video conference call ID.'),
      'rid?': type('string').describe('The ID of the room the call belongs to.'),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoConferenceCancel = os
  .route({
    method: 'POST',
    path: '/api/v1/video-conference.cancel',
    tags: ['Video Conference'],
    summary: 'Cancel Video Conference',
    description:
      'Cancel a specific video conference call. You can only cancel a call that is in the calling state. Rate limiting: 3 requests per 60 seconds.',
  })
  .input(type({ callId: type('string').describe('Enter the call ID that you want to cancel.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoConferenceDecline = os
  .route({
    method: 'POST',
    path: '/api/v1/video-conference.decline',
    tags: ['Video Conference'],
    summary: 'Decline a Video Conference',
    description:
      "Records that you declined the call. Only your own membership is updated; the call keeps running for everyone else, and you can still join it later.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 10 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
  })
  .input(type({ callId: type('string').describe('The video conference call ID.'), '+': 'reject' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoConferenceLeave = os
  .route({
    method: 'POST',
    path: '/api/v1/video-conference.leave',
    tags: ['Video Conference'],
    summary: 'Leave a Video Conference',
    description:
      "Records that you left the call. The conference ends when no participant is left in it.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 20 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
  })
  .input(type({ callId: type('string').describe('The video conference call ID.'), '+': 'reject' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoConferenceHeartbeat = os
  .route({
    method: 'POST',
    path: '/api/v1/video-conference.heartbeat',
    tags: ['Video Conference'],
    summary: 'Renew Video Conference Presence',
    description:
      "Confirms that you are still in the call. The call window sends this request periodically. When these requests stop, for example because the client closed unexpectedly, the server records you as having left the call.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 20 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
  })
  .input(type({ callId: type('string').describe('The video conference call ID.'), '+': 'reject' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoConferenceRing = os
  .route({
    method: 'POST',
    path: '/api/v1/video-conference.ring',
    tags: ['Video Conference'],
    summary: 'Ring a Video Conference Member',
    description:
      "Rings a conference member who is not in the call. The response field `rang` is `false` when no ring was sent, for example because the member is already in the call, is already being rung, or the call has ended.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 5 per minute per client IP address.\n\nPermission required: `videoconf-ring-users`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
  })
  .input(
    type({
      callId: type('string').describe('The video conference call ID.'),
      userId: type('string').describe(
        'The user ID (not the username) of the conference member to ring.',
      ),
      '+': 'reject',
    }),
  )
  .output(
    type({
      'rang?': type('boolean').describe('Whether the member was rung.'),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoConferenceAddParticipants = os
  .route({
    method: 'POST',
    path: '/api/v1/video-conference.add-participants',
    tags: ['Video Conference'],
    summary: 'Add Video Conference Participants',
    description:
      "Adds users as members of the conference. Membership allows a user to join the call, but does not add them to the conference's room, so they might not be able to read the call chat. Use `video-conference.info` to check `chatAccess`, and `video-conference.share-chat` to give members access to the chat.\n\nThe response lists the user IDs of the members that were added. Users who are already members, usernames that do not exist, and calls that have ended result in no additions.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 5 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
  })
  .input(
    type({
      callId: type('string').describe('The video conference call ID.'),
      users: type('string[]')
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
        ),
      'ring?': type('boolean').describe(
        'Whether to ring the people being added. Defaults to `false`. Ringing also requires the `videoconf-ring-users` permission; without it, the users are added without being rung.',
      ),
      '+': 'reject',
    }),
  )
  .output(
    type({
      'added?': type('string[]').describe('The user IDs of the members that were added.'),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoConferenceRename = os
  .route({
    method: 'POST',
    path: '/api/v1/video-conference.rename',
    tags: ['Video Conference'],
    summary: 'Rename a Video Conference',
    description:
      "Changes the title of an ongoing group video conference. Only the user who started the call can rename it. Otherwise, the request fails with `error-not-allowed`. Calls that have ended and direct calls cannot be renamed and return `error-invalid-video-conf`.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 10 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
  })
  .input(
    type({
      callId: type('string').describe('The video conference call ID.'),
      title: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The new conference title. Leading and trailing spaces are removed.'),
      '+': 'reject',
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoConferenceShareChat = os
  .route({
    method: 'POST',
    path: '/api/v1/video-conference.share-chat',
    tags: ['Video Conference'],
    summary: 'Share Video Conference Chat',
    description:
      "Gives the conference members who cannot read the call chat access to it, and returns the ID of the room that holds the chat afterwards. If every member already has access, the current chat room ID is returned and nothing changes. When the selected `mode` is not allowed, the request fails with `error-not-allowed`.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 5 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
  })
  .input(
    type({
      callId: type('string').describe('The video conference call ID.'),
      mode: type("'invite' | 'discussion'").describe(
        'How to give members access to the call chat:\n* `invite`: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.\n* `discussion`: Move the chat to a new discussion that includes the conference members. Requires discussions to be enabled and the `start-discussion` or `start-discussion-other-user` permission.',
      ),
      '+': 'reject',
    }),
  )
  .output(
    type({
      'rid?': type('string').describe('The ID of the room that holds the call chat.'),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoConferenceJoinable = os
  .route({
    method: 'GET',
    path: '/api/v1/video-conference.joinable',
    tags: ['Video Conference'],
    summary: 'Get Joinable Video Conferences',
    description:
      'Lists the video conferences running now that you can join, including calls you are already in and calls that are ringing for you. Empty calls are not listed. Requests are limited to 30 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
  })
  .output(
    type({
      'calls?': type(
        type({
          'callId?': 'string',
          'name?': type('string').describe(
            'The conference title, or the room name if the conference has no title.',
          ),
          'createdAt?': 'string',
          'usersCount?': type('number.integer').describe('The number of people in the call now.'),
          'participants?': type(
            type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          )
            .array()
            .describe(
              'Some of the people in the call. The list is capped by the server; use `usersCount` for the total.',
            ),
          'joined?': type('boolean').describe('Whether you are in the call.'),
          'declined?': type('boolean').describe('Whether you declined the call.'),
          'ringingAt?': type('string').describe('When you were last rung for this call.'),
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MediaCallsState = os
  .route({
    method: 'GET',
    path: '/api/v1/media-calls.state',
    tags: ['Media Calls'],
    summary: 'Get Current Media Call State',
    description:
      "Returns ongoing media calls the authenticated user is part of. It shows call's latest server-side state — `ringing`, `active`, etc.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.4.0   | Added       |\n",
    successDescription: 'The list of in-flight calls for the authenticated user.',
  })
  .output(
    type({
      'calls?': type(
        type({
          '_id?': type('string.uuid').describe('Unique identifier of the call.'),
          'service?': type("'webrtc'").describe('Underlying media service powering the call.'),
          'kind?': type("'direct'").describe('Call topology.'),
          'state?': type("'ringing' | 'active'").describe(
            'Current lifecycle state of the call.\n- `ringing` : invitation sent, callee has not yet answered.\n- `active` : call accepted and media is flowing.\n',
          ),
          'createdBy?': type({
            'type?': 'string',
            'id?': type('string').describe('Rocket.Chat user id.'),
            'contractId?': type('string.uuid').describe(
              'Device/session contract id registered with the media-call service.',
            ),
          }).describe('The actor who created the call.'),
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the call record was created on the server.'),
          'caller?': type({
            'type?': 'string',
            'id?': 'string',
            'contractId?': 'string',
            'displayName?': 'string',
            'username?': 'string',
          }).describe('The party initiating the call. Always carries `contractId`.'),
          'callee?': type({
            'type?': 'string',
            'id?': 'string',
            'contractId?': type('string').describe('Set once the call is accepted.'),
            'displayName?': 'string',
            'username?': 'string',
          }).describe(
            'The party being called. `contractId` is omitted while\nthe call is `ringing` (no device has answered yet)\nand populated once accepted.\n',
          ),
          'expiresAt?': type('string').describe(
            'When the current state will expire if no further activity occurs.',
          ),
          'uids?': type('string[]').describe('User IDs of every participant in the call.'),
          'ended?': type('boolean').describe(
            'Always `false` for entries returned by this endpoint.',
          ),
          'callerRequestedId?': type('string').describe(
            'Client-supplied correlation id for the call request.',
          ),
          'features?': type('string[]').describe('Feature flags negotiated for this call.'),
          '_updatedAt?': type('string').describe('When the call record was last updated.'),
          'acceptedAt?': type('string').describe(
            'Set once the callee accepts. Absent while ringing.',
          ),
          'activatedAt?': type('string').describe(
            'Set once media becomes active. Absent while ringing.',
          ),
        }),
      )
        .array()
        .describe('All in-flight calls the authenticated user participates in.'),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MediaCallsInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/media-calls.info',
    tags: ['Media Calls'],
    summary: 'Get Media Call Details',
    description:
      'Returns the stored record for a media call, including ended calls. The record includes the sipCallId for external (SIP) calls. Only participants of the call can access the record.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
  })
  .input(type({ callId: type('string') }))
  .output(
    type({
      'call?': type({
        '_id?': type('string').describe('The media call ID.'),
        'service?': "'webrtc'",
        'kind?': "'direct'",
        'state?': "'none' | 'ringing' | 'accepted' | 'active' | 'hangup'",
        'createdBy?': type({}).describe('The actor who created the call.'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'caller?': type({
          'type?': 'string',
          'id?': 'string',
          'contractId?': 'string',
          'displayName?': 'string',
          'username?': 'string',
          'sipExtension?': 'string',
        }).describe('The party that started the call. `type` is `user` or `sip`.'),
        'callee?': type({
          'type?': 'string',
          'id?': 'string',
          'contractId?': 'string',
          'displayName?': 'string',
          'username?': 'string',
          'sipExtension?': 'string',
        }).describe('The party being called. `type` is `user` or `sip`.'),
        'ended?': 'boolean',
        'endedBy?': type({}),
        'endedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'hangupReason?': 'string',
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'acceptedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'activatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'uids?': type('string[]').describe('The user IDs of the call participants.'),
        'features?': 'string[]',
        'sipCallId?': type('string').describe(
          'The SIP Call-ID of an external call. Present only for calls that went through SIP.',
        ),
        '_updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AuditAuditions = os
  .route({
    method: 'GET',
    path: '/api/v1/audit.auditions',
    tags: ['Audit'],
    summary: 'List Auditions',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nLists the audit searches performed during a specified period. This endpoint requires a license that includes the `auditing` module. Dates use ISO 8601 format. Requests are limited to ten per minute.\n\nThis endpoint replaces the `auditGetAuditions` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `can-audit-log`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
  })
  .input(
    type({
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(
    type({
      auditions: type(
        type({
          _id: 'string',
          '_updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          ts: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          results: 'number',
          u: type({
            _id: 'string',
            'username?': 'string',
            'name?': 'string',
            'avatarETag?': 'string',
            '+': 'reject',
          }),
          fields: type({
            type: 'string',
            'msg?': 'string | null',
            'startDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'endDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'rids?': 'string[] | null',
            'room?': 'string | null',
            'users?': 'string[] | null',
            'visitor?': 'string | null',
            'agent?': 'string | null',
            'filters?': 'string | null',
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      )
        .array()
        .describe('The audit log entries recorded in the requested period.'),
      success: 'boolean',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AuditMessages = os
  .route({
    method: 'POST',
    path: '/api/v1/audit.messages',
    tags: ['Audit'],
    summary: 'Audit Messages',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSearches messages for an audit and records the search in the audit log. This endpoint requires a license that includes the `auditing` module. Dates use ISO 8601 format. Requests are limited to ten per minute.\n\nThis endpoint replaces the `auditGetMessages` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `can-audit`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
  })
  .input(
    type({
      'rid?': type('string').describe('The ID of the room to search in. Optional.'),
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The beginning of the period to search, as an ISO date string.'),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The end of the period to search, as an ISO date string.'),
      users: type('string[]').describe('The usernames whose messages are audited.'),
      msg: type('string | null').describe('The text to search for in the messages.'),
      type: type('string').describe(
        'The audit target. Use `u` for users, `d` for a direct message, or `l` for Omnichannel rooms. When `rid` is provided, the room ID determines the target.',
      ),
      'visitor?': type('string | null').describe('The ID of the Omnichannel visitor to audit.'),
      'agent?': type('string | null').describe('The ID of the Omnichannel agent to audit.'),
      '+': 'reject',
    }),
  )
  .output(
    type({
      messages: type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        }),
      )
        .array()
        .describe('The messages matching the audit search.'),
      success: 'boolean',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AuditOmnichannelMessages = os
  .route({
    method: 'POST',
    path: '/api/v1/audit.omnichannelMessages',
    tags: ['Audit'],
    summary: 'Audit Omnichannel Messages',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSearches <a href="https://docs.rocket.chat/docs/omnichannel" target="_blank">Omnichannel</a> messages for an audit and records the search in the audit log. This endpoint requires a license that includes the `auditing` module. Dates use ISO 8601 format. Requests are limited to ten per minute.\n\nThis endpoint replaces the `auditGetOmnichannelMessages` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `can-audit`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
  })
  .input(
    type({
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The beginning of the period to search, as an ISO date string.'),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The end of the period to search, as an ISO date string.'),
      users: type('string[]').describe('The usernames associated with the audit search.'),
      msg: type('string | null').describe('The text to search for in the messages.'),
      type: type('string').describe('The audit type recorded in the audit log.'),
      'visitor?': type('string | null').describe('The ID of the Omnichannel visitor to audit.'),
      'agent?': type('string | null').describe('The ID of the Omnichannel agent to audit.'),
      '+': 'reject',
    }),
  )
  .output(
    type({
      messages: type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        }),
      )
        .array()
        .describe('The Omnichannel messages matching the audit search.'),
      success: 'boolean',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
