import { os } from '@orpc/server'
import * as v from 'valibot'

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
      _id: v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        settings: v.array(
          v.partial(v.object({ _id: v.string(), value: v.union([v.boolean(), v.string()]) })),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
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
    v.strictObject({
      services: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            name: v.string(),
            clientId: v.string(),
            buttonLabelText: v.string(),
            buttonColor: v.string(),
            buttonLabelColor: v.string(),
            custom: v.boolean(),
            service: v.string(),
            serverURL: v.string(),
            tokenPath: v.string(),
            identityPath: v.string(),
            authorizePath: v.string(),
            scope: v.string(),
            loginStyle: v.string(),
            tokenSentVia: v.string(),
            identityTokenSentVia: v.string(),
            usernameField: v.string(),
            mergeUsers: v.boolean(),
            hideButtonOnMobile: v.pipe(
              v.boolean(),
              v.description(
                "Whether mobile clients should hide the service's login button. For SAML, this is always `true`.",
              ),
            ),
            clientConfig: v.pipe(
              v.partial(
                v.object({
                  provider: v.pipe(v.string(), v.description('The configured SAML provider name.')),
                }),
              ),
              v.description('Client configuration for the login service.'),
            ),
            entryPoint: v.pipe(
              v.string(),
              v.description('The URL where Rocket.Chat sends SAML authentication requests.'),
            ),
            idpSLORedirectURL: v.pipe(
              v.string(),
              v.description(
                'The identity provider URL where Rocket.Chat sends SAML logout requests.',
              ),
            ),
            usernameNormalize: v.picklist(['None', 'Lowercase']),
            immutableProperty: v.picklist(['Username', 'EMail']),
            generateUsername: v.boolean(),
            debug: v.boolean(),
            nameOverwrite: v.boolean(),
            mailOverwrite: v.boolean(),
            issuer: v.pipe(v.string(), v.description('The SAML service provider issuer.')),
            logoutBehaviour: v.picklist(['SAML', 'Local']),
            defaultUserRole: v.string(),
            signatureValidationType: v.picklist(['All', 'Response', 'Assertion', 'Either', 'None']),
            validateLogoutRequestSignature: v.boolean(),
            validateLogoutResponseSignature: v.boolean(),
            userDataFieldMap: v.pipe(
              v.string(),
              v.description('A JSON string that maps SAML user fields to Rocket.Chat user fields.'),
            ),
            allowedClockDrift: v.number(),
            channelsAttributeUpdate: v.boolean(),
            includePrivateChannelsInUpdate: v.boolean(),
            customAuthnContext: v.string(),
            authnContextComparison: v.picklist(['better', 'exact', 'maximum', 'minimum']),
            identifierFormat: v.string(),
            nameIDPolicyTemplate: v.string(),
            authnContextTemplate: v.string(),
            authRequestTemplate: v.string(),
            logoutResponseTemplate: v.string(),
            logoutRequestTemplate: v.string(),
            metadataCertificateTemplate: v.string(),
            metadataTemplate: v.string(),
          }),
        ),
      ),
      success: v.literal(true),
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
    v.object({
      includeDefaults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    }),
  )
  .output(
    v.partial(
      v.object({
        settings: v.array(
          v.partial(v.object({ _id: v.string(), value: v.union([v.boolean(), v.string()]) })),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      settings: v.pipe(
        v.pipe(
          v.array(
            v.object({
              _id: v.pipe(v.string(), v.description('The unique ID of the setting.')),
              value: v.pipe(
                v.any(),
                v.description(
                  'The value to set for the setting. The accepted type depends on the setting.',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
        v.description('The list of settings to update.'),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the custom OAuth method that you want to add.'),
        v.metadata({ examples: ['MyCustomOAuth'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the custom OAuth service that you want to remove.'),
        v.metadata({ examples: ['myProvider'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .input(v.object({ _id: v.string() }))
  .output(v.partial(v.object({ _id: v.string(), value: v.boolean(), success: v.boolean() })))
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
    v.object({
      _id: v.string(),
      value: v.pipe(
        v.string(),
        v.description('The value to update the setting.'),
        v.metadata({ examples: ['My Workspace'] }),
      ),
      color: v.optional(
        v.pipe(
          v.string(),
          v.description('The color code to update the setting.'),
          v.metadata({ examples: ['#04436A'] }),
        ),
      ),
      editor: v.optional(
        v.pipe(
          v.string(),
          v.description('The editor key, with color value. Required, if color was set.'),
          v.metadata({ examples: ['color'] }),
        ),
      ),
      execute: v.optional(
        v.pipe(
          v.boolean(),
          v.description('To trigger a action-button.'),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.partial(
      v.object({
        settings: v.pipe(
          v.array(
            v.partial(
              v.object({
                _id: v.string(),
                type: v.string(),
                value: v.any(),
                values: v.array(v.partial(v.object({ key: v.string(), i18nLabel: v.string() }))),
                wizard: v.partial(
                  v.object({
                    step: v.pipe(v.number(), v.integer()),
                    order: v.pipe(v.number(), v.integer()),
                  }),
                ),
              }),
            ),
          ),
          v.description('The settings shown in the setup wizard.'),
        ),
        serverAlreadyRegistered: v.pipe(
          v.boolean(),
          v.description('Whether the workspace is already registered with Rocket.Chat Cloud.'),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.partial(
      v.object({
        configurations: v.array(
          v.partial(v.object({ _id: v.string(), service: v.string(), clientId: v.string() })),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      token: v.pipe(
        v.string(),
        v.description('The registration token from your Rocket.Chat Cloud account.'),
        v.metadata({ examples: ['5f03461b-9073-41e5-986d-e70f4d6ecbd1'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .input(
    v.object({
      cloudBlob: v.pipe(v.string(), v.description('Enter the workspace deployment ID.')),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.partial(
      v.object({
        registrationStatus: v.partial(
          v.object({
            workspaceRegistered: v.pipe(
              v.boolean(),
              v.description(
                'Whether the workspace has an active Cloud Client ID and Secret configured.',
              ),
            ),
            workspaceId: v.pipe(v.string(), v.description("The workspace's Rocket.Chat Cloud ID.")),
            uniqueId: v.pipe(v.string(), v.description("The workspace's unique installation ID.")),
            token: v.string(),
            email: v.pipe(
              v.string(),
              v.description('The registered organization email on Rocket.Chat Cloud.'),
            ),
          }),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.partial(
      v.object({
        registerData: v.pipe(
          v.string(),
          v.description('The base64-encoded workspace registration payload.'),
        ),
        success: v.boolean(),
      }),
    ),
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
  .input(v.object({ url: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DnsResolveSrv = os
  .route({
    method: 'POST',
    path: '/api/v1/dns.resolve.srv',
    tags: ['DNS'],
    summary: 'Resolve DNS URL Records',
    description: 'Resolves DNS URL records for a hostname.',
  })
  .input(v.object({ url: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1E2eFetchMyKeys = os
  .route({
    method: 'GET',
    path: '/api/v1/e2e.fetchMyKeys',
    tags: ['E2E'],
    summary: 'Get E2E Keys',
    description: 'Retrieves E2E keys of logged in user.',
  })
  .output(
    v.partial(v.object({ public_key: v.string(), private_key: v.string(), success: v.boolean() })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1E2eGetUsersOfRoomWithoutKey = os
  .route({
    method: 'GET',
    path: '/api/v1/e2e.getUsersOfRoomWithoutKey',
    tags: ['E2E'],
    summary: 'Get Users of Room Without E2E key',
    description: 'Retrieves user IDs Of room without E2E key.',
  })
  .input(v.object({ rid: v.string() }))
  .output(
    v.partial(
      v.object({
        users: v.array(
          v.partial(
            v.object({ _id: v.string(), e2e: v.partial(v.object({ public_key: v.string() })) }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      rid: v.pipe(v.string(), v.description('The room ID.')),
      keyID: v.pipe(
        v.string(),
        v.description('The key that you want to set for the room. Enter a unique string.'),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1E2eSetUserPublicAndPrivateKeys = os
  .route({
    method: 'POST',
    path: '/api/v1/e2e.setUserPublicAndPrivateKeys',
    tags: ['E2E'],
    summary: 'Set User Key',
  })
  .input(
    v.object({
      public_key: v.pipe(v.string(), v.description('Enter a unique string as your public key.')),
      private_key: v.pipe(v.string(), v.description('Enter a unique string as your private key.')),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1E2eUpdateGroupKey = os
  .route({
    method: 'POST',
    path: '/api/v1/e2e.updateGroupKey',
    tags: ['E2E'],
    summary: 'Update User E2E Key in Room',
  })
  .input(
    v.object({
      uid: v.pipe(v.string(), v.description('The user ID whose key you want to update.')),
      rid: v.pipe(v.string(), v.description('The room ID.')),
      key: v.pipe(v.string(), v.description('The updated key.')),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .input(
    v.object({
      rid: v.pipe(
        v.string(),
        v.description('The room ID.'),
        v.metadata({ examples: ['wCiXndNp5NqNY3uCc'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .input(
    v.object({
      rid: v.pipe(
        v.string(),
        v.description('The room ID.'),
        v.metadata({ examples: ['wCiXndNp5NqNY3uCc'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.object({
      roomIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        usersWaitingForE2EKeys: v.pipe(
          v.record(
            v.string(),
            v.array(v.partial(v.object({ _id: v.string(), public_key: v.string() }))),
          ),
          v.description(
            "An object keyed by room ID. Each value lists the users waiting for that room's key.",
          ),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      usersSuggestedGroupKeys: v.pipe(
        v.record(
          v.string(),
          v.array(
            v.object({
              _id: v.pipe(
                v.string(),
                v.description('The ID of the user to suggest the key to.'),
                v.metadata({ examples: ['XycfA5CetCPuEjqxw'] }),
              ),
              key: v.pipe(
                v.string(),
                v.description("The room key, encrypted with the user's E2E public key."),
                v.metadata({ examples: ['8ee4c64e1012bm9lbmNyeXB0ZWQta2V5'] }),
              ),
              oldKeys: v.optional(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        e2eKeyId: v.pipe(
                          v.string(),
                          v.description('The ID of the previous room key.'),
                          v.metadata({ examples: ['3f2a9c1b7d4e'] }),
                        ),
                        ts: v.pipe(
                          v.string(),
                          v.description(
                            'The date and time the key was replaced, as an ISO 8601 string.',
                          ),
                          v.metadata({ examples: ['2026-01-15T10:30:00.000Z'] }),
                        ),
                        E2EKey: v.pipe(
                          v.string(),
                          v.description(
                            "The previous room key, encrypted with the user's E2E public key.",
                          ),
                          v.metadata({ examples: ['3f2a9c1b7d4eb2xkLWVuY3J5cHRlZC1rZXk'] }),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    "Optional. The room's previous keys, encrypted for the user, so the user can read older messages.",
                  ),
                ),
              ),
            }),
          ),
        ),
        v.description(
          'An object keyed by room ID. Each value is an array of the users to suggest a key to in that room.',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.object({
      rid: v.pipe(
        v.string(),
        v.description('The room ID.'),
        v.metadata({ examples: ['wCiXndNp5NqNY3uCc'] }),
      ),
      e2eKey: v.pipe(
        v.string(),
        v.description("The new room key, encrypted with the authenticated user's E2E public key."),
        v.metadata({ examples: ['9b7c2e4f1a6dbmV3LWVuY3J5cHRlZC1rZXk'] }),
      ),
      e2eKeyId: v.pipe(
        v.string(),
        v.description('The ID of the new room key.'),
        v.metadata({ examples: ['9b7c2e4f1a6d'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.object({
      binaryContent: v.pipe(v.string(), v.description('The uploaded file.')),
      importerKey: v.pipe(
        v.string(),
        v.description(
          'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
        ),
      ),
      fileName: v.pipe(v.string(), v.description('The name of the file to be imported.')),
      contentType: v.pipe(
        v.string(),
        v.description(
          'The imported file [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types).',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.object({
      fileUrl: v.pipe(
        v.string(),
        v.description('The url of the file. It must start with `http` or `https`.'),
      ),
      importerKey: v.pipe(
        v.string(),
        v.description(
          'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.object({
      input: v.pipe(
        v.object({
          users: v.pipe(
            v.partial(
              v.object({
                all: v.pipe(v.boolean(), v.description('Set to `true` to import all users.')),
                list: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'When `all` is false, list the record IDs of users to be imported.',
                  ),
                ),
              }),
            ),
            v.description(
              'An object of the users to be imported. If `all` is true, `list` is ignored.',
            ),
          ),
          channels: v.pipe(
            v.partial(
              v.object({
                all: v.pipe(v.boolean(), v.description('Set to `true` to import all channels.')),
                list: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'When `all` is false, list the record IDs of channels to be imported.',
                  ),
                ),
              }),
            ),
            v.description(
              'An object of the channels to import. If `all` is true, `list` is ignored.',
            ),
          ),
        }),
        v.description('The input object contains two arrays: `users` and `channels`.'),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.partial(
      v.object({
        users: v.array(v.partial(v.object({}))),
        channels: v.array(v.partial(v.object({}))),
        message_count: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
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
    v.partial(
      v.object({
        key: v.string(),
        name: v.string(),
        step: v.string(),
        count: v.partial(
          v.object({
            completed: v.pipe(v.number(), v.integer()),
            total: v.pipe(v.number(), v.integer()),
          }),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.array(
      v.partial(
        v.object({
          _id: v.string(),
          type: v.string(),
          importerKey: v.string(),
          ts: v.pipe(v.number(), v.integer()),
          status: v.string(),
          valid: v.boolean(),
          user: v.string(),
          _updatedAt: v.string(),
        }),
      ),
    ),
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
  .output(v.partial(v.object({ success: v.boolean(), count: v.pipe(v.number(), v.integer()) })))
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
  .output(v.partial(v.object({ success: v.boolean(), count: v.pipe(v.number(), v.integer()) })))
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
    v.partial(
      v.object({
        success: v.boolean(),
        operation: v.partial(
          v.object({
            _id: v.string(),
            type: v.string(),
            importerKey: v.string(),
            ts: v.pipe(v.number(), v.integer()),
            status: v.string(),
            valid: v.boolean(),
            user: v.string(),
            _updatedAt: v.string(),
          }),
        ),
      }),
    ),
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
  .output(v.array(v.partial(v.object({ key: v.string(), name: v.string() }))))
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
    v.partial(
      v.object({
        operation: v.partial(
          v.object({
            _id: v.string(),
            type: v.string(),
            importerKey: v.string(),
            ts: v.string(),
            status: v.string(),
            valid: v.boolean(),
            user: v.string(),
            _updatedAt: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.partial(
      v.object({
        users: v.array(
          v.object({
            username: v.optional(v.pipe(v.string(), v.description('The user name.'))),
            emails: v.pipe(v.array(v.string()), v.description('The user email addresses.')),
            importIds: v.pipe(
              v.array(v.string()),
              v.description('A list of IDs that can identify the user.'),
            ),
            name: v.optional(v.pipe(v.string(), v.description("The user's display name."))),
            password: v.optional(
              v.pipe(v.string(), v.description('A password to assign to this user.')),
            ),
            utcOffset: v.optional(
              v.pipe(
                v.number(),
                v.description("The user's timezone, in number of hours relative to UTC."),
              ),
            ),
            roles: v.optional(
              v.pipe(v.array(v.string()), v.description('A list of roles to assign to the user')),
            ),
            type: v.optional(
              v.pipe(v.string(), v.description('The user type, must be either "user" or "bot".')),
            ),
            bio: v.optional(v.pipe(v.string(), v.description("The user's profile bio."))),
            deleted: v.optional(
              v.pipe(v.boolean(), v.description('Was the user deleted from the previous system?')),
            ),
            avatarUrl: v.optional(
              v.pipe(v.string(), v.description("A URL pointing to the user's avatar picture.")),
            ),
          }),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.partial(
      v.object({
        state: v.string(),
        operation: v.partial(
          v.object({
            _id: v.string(),
            type: v.string(),
            importerKey: v.string(),
            ts: v.string(),
            status: v.string(),
            valid: v.boolean(),
            user: v.string(),
            _updatedAt: v.string(),
            count: v.partial(
              v.object({
                total: v.pipe(v.number(), v.integer()),
                users: v.pipe(v.number(), v.integer()),
              }),
            ),
          }),
        ),
        success: v.boolean(),
      }),
    ),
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
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.partial(
      v.object({
        instances: v.array(
          v.partial(
            v.object({
              address: v.string(),
              currentStatus: v.partial(
                v.object({
                  connected: v.boolean(),
                  lastHeartbeatTime: v.pipe(v.number(), v.integer()),
                  local: v.boolean(),
                }),
              ),
              instanceRecord: v.partial(
                v.object({
                  _id: v.string(),
                  _createdAt: v.string(),
                  _updatedAt: v.string(),
                  extraInformation: v.partial(
                    v.object({
                      host: v.string(),
                      port: v.string(),
                      tcpPort: v.pipe(v.number(), v.integer()),
                      os: v.partial(
                        v.object({
                          type: v.string(),
                          platform: v.string(),
                          arch: v.string(),
                          release: v.string(),
                          uptime: v.number(),
                          loadavg: v.array(v.number()),
                          totalmem: v.pipe(v.number(), v.integer()),
                          freemem: v.pipe(v.number(), v.integer()),
                          cpus: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                      nodeVersion: v.string(),
                      conns: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  name: v.string(),
                  pid: v.pipe(v.number(), v.integer()),
                }),
              ),
              broadcastAuth: v.boolean(),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      oldest: v.optional(v.string()),
      latest: v.optional(v.string()),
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
        reports: v.array(
          v.partial(
            v.object({
              rooms: v.array(
                v.partial(v.object({ _id: v.string(), t: v.string(), federated: v.boolean() })),
              ),
              count: v.pipe(v.number(), v.integer()),
              message: v.string(),
              msgId: v.string(),
              ts: v.string(),
              username: v.string(),
              name: v.string(),
              userId: v.string(),
              isUserDeleted: v.boolean(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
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
      sort: v.optional(v.any()),
      userId: v.string(),
    }),
  )
  .output(
    v.partial(
      v.object({
        user: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
        messages: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              message: v.partial(
                v.object({
                  _id: v.string(),
                  rid: v.string(),
                  msg: v.string(),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  _updatedAt: v.string(),
                  urls: v.array(v.partial(v.object({}))),
                  mentions: v.array(v.partial(v.object({}))),
                  channels: v.array(v.partial(v.object({}))),
                  md: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        value: v.array(
                          v.partial(v.object({ type: v.string(), value: v.string() })),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
              room: v.partial(v.object({ _id: v.string(), t: v.string() })),
              ts: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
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
      sort: v.optional(v.any()),
      msgId: v.string(),
    }),
  )
  .output(
    v.partial(
      v.object({
        reports: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              description: v.string(),
              reportedBy: v.partial(
                v.object({
                  _id: v.string(),
                  username: v.string(),
                  name: v.string(),
                  createdAt: v.string(),
                }),
              ),
              room: v.partial(v.object({ _id: v.string(), t: v.string() })),
              ts: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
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
  .input(v.object({ reportId: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.partial(
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            'The ID of the user whose reports to dismiss. This parameter is required if `msgId` is not provided.',
          ),
          v.metadata({ examples: ['BsNr28znDkG8aeo7W'] }),
        ),
        msgId: v.pipe(
          v.string(),
          v.description(
            'The ID of the message which reports to dismiss. This parameter is required if `userId` is not provided.',
          ),
          v.metadata({ examples: ['7aDSXtjMA3KPWxdt2'] }),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description('The ID of the user whose reports to dismiss.'),
        v.metadata({ examples: ['BsNr28znDkG8aeo7W'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          'Enter the user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
        ),
        v.metadata({ examples: ['qHWhoJwwgk4bwcoNq'] }),
      ),
      reason: v.optional(
        v.pipe(v.string(), v.description('Enter a reason for dismissing the reported user.')),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .input(v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['Ahgf5k9Ca4YEdMjwX'] })) }))
  .output(
    v.partial(
      v.object({
        user: v.partial(
          v.object({
            _id: v.string(),
            createdAt: v.string(),
            username: v.string(),
            emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
            roles: v.array(v.string()),
            active: v.boolean(),
            name: v.string(),
            avatarETag: v.string(),
          }),
        ),
        reports: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              description: v.string(),
              reportedBy: v.partial(
                v.object({
                  _id: v.string(),
                  name: v.string(),
                  username: v.string(),
                  createdAt: v.string(),
                }),
              ),
              reportedUser: v.partial(
                v.object({
                  _id: v.string(),
                  createdAt: v.string(),
                  username: v.string(),
                  emails: v.array(
                    v.partial(v.object({ address: v.string(), verified: v.boolean() })),
                  ),
                  name: v.string(),
                }),
              ),
              ts: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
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
    v.partial(
      v.object({
        reports: v.array(
          v.partial(
            v.object({
              count: v.pipe(v.number(), v.integer()),
              reportedUser: v.partial(
                v.object({
                  _id: v.string(),
                  createdAt: v.string(),
                  username: v.string(),
                  emails: v.array(
                    v.partial(v.object({ address: v.string(), verified: v.boolean() })),
                  ),
                  name: v.string(),
                }),
              ),
              ts: v.string(),
            }),
          ),
        ),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      filter: v.optional(v.string()),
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
        sessions: v.array(
          v.partial(
            v.object({
              sessionId: v.string(),
              userId: v.string(),
              device: v.partial(
                v.object({
                  type: v.string(),
                  name: v.string(),
                  longVersion: v.string(),
                  os: v.partial(v.object({ name: v.string(), version: v.string() })),
                  version: v.string(),
                }),
              ),
              host: v.string(),
              ip: v.string(),
              loginAt: v.string(),
              _id: v.string(),
              current: v.pipe(
                v.boolean(),
                v.description('Whether the session belongs to the device making the request.'),
              ),
            }),
          ),
        ),
        total: v.pipe(v.number(), v.integer()),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      filter: v.optional(v.string()),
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
        sessions: v.array(
          v.partial(
            v.object({
              sessionId: v.string(),
              userId: v.string(),
              device: v.partial(
                v.object({
                  type: v.string(),
                  name: v.string(),
                  longVersion: v.string(),
                  os: v.partial(v.object({ name: v.string(), version: v.string() })),
                  version: v.string(),
                }),
              ),
              host: v.string(),
              ip: v.string(),
              loginAt: v.string(),
              _user: v.partial(v.object({ username: v.string(), name: v.string() })),
              _id: v.string(),
            }),
          ),
        ),
        total: v.pipe(v.number(), v.integer()),
        count: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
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
  .input(v.object({ sessionId: v.string() }))
  .output(
    v.partial(
      v.object({
        _id: v.string(),
        type: v.string(),
        sessionId: v.string(),
        instanceId: v.string(),
        loginToken: v.string(),
        ip: v.string(),
        host: v.string(),
        device: v.partial(
          v.object({
            type: v.string(),
            name: v.string(),
            longVersion: v.string(),
            os: v.partial(v.object({ name: v.string(), version: v.string() })),
            version: v.string(),
          }),
        ),
        userId: v.string(),
        roles: v.array(v.string()),
        mostImportantRole: v.string(),
        loginAt: v.string(),
        day: v.pipe(v.number(), v.integer()),
        month: v.pipe(v.number(), v.integer()),
        year: v.pipe(v.number(), v.integer()),
        searchTerm: v.string(),
        createdAt: v.string(),
        _updatedAt: v.string(),
        closedAt: v.string(),
        lastActivityAt: v.string(),
        success: v.boolean(),
      }),
    ),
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
  .input(v.object({ sessionId: v.string() }))
  .output(
    v.partial(
      v.object({
        sessionId: v.string(),
        userId: v.string(),
        device: v.partial(
          v.object({
            type: v.string(),
            name: v.string(),
            longVersion: v.string(),
            os: v.partial(v.object({ name: v.string(), version: v.string() })),
            version: v.string(),
          }),
        ),
        host: v.string(),
        ip: v.string(),
        loginAt: v.string(),
        _user: v.partial(v.object({ name: v.string(), username: v.string() })),
        _id: v.string(),
        success: v.boolean(),
      }),
    ),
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
  .input(v.object({ sessionId: v.pipe(v.string(), v.description('The session ID.')) }))
  .output(v.partial(v.object({ sessionId: v.string(), success: v.boolean() })))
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
  .input(
    v.object({
      sessionId: v.pipe(
        v.string(),
        v.description('The session ID.'),
        v.metadata({ examples: ['tTouumJMrHMjnedWf'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ sessionId: v.string(), success: v.boolean() })))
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
  .output(v.partial(v.object({})))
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
    v.partial(
      v.object({
        providerName: v.string(),
        capabilities: v.partial(
          v.object({ mic: v.boolean(), cam: v.boolean(), title: v.boolean() }),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      roomId: v.pipe(v.string(), v.metadata({ examples: ['674eca3e43725ce31dd9a2e8'] })),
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
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              type: v.string(),
              users: v.array(
                v.partial(
                  v.object({
                    _id: v.string(),
                    username: v.string(),
                    name: v.string(),
                    avatarETag: v.string(),
                    ts: v.string(),
                  }),
                ),
              ),
              messages: v.partial(v.object({ started: v.string() })),
              status: v.pipe(v.number(), v.integer()),
              anonymousUsers: v.pipe(v.number(), v.integer()),
              createdAt: v.string(),
              providerName: v.string(),
              ringing: v.boolean(),
              title: v.string(),
              rid: v.string(),
              createdBy: v.partial(
                v.object({ _id: v.string(), name: v.string(), username: v.string() }),
              ),
              _updatedAt: v.string(),
              url: v.string(),
              endedAt: v.string(),
            }),
          ),
        ),
        offset: v.pipe(v.number(), v.integer()),
        count: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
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
  .input(
    v.object({
      callId: v.pipe(v.string(), v.metadata({ examples: ['697866d5c8b053302078137a'] })),
    }),
  )
  .output(
    v.partial(
      v.object({
        _id: v.string(),
        type: v.string(),
        users: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              username: v.string(),
              name: v.string(),
              avatarETag: v.string(),
              ts: v.pipe(
                v.string(),
                v.description('When the user became a member of the conference.'),
              ),
              joined: v.pipe(v.boolean(), v.description('Whether the member joined the call.')),
              joinedAt: v.string(),
              declined: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the member declined the call. A member can decline and join later.',
                ),
              ),
              declinedAt: v.string(),
              leftAt: v.pipe(
                v.string(),
                v.description('When the member last left the call. Cleared if the member rejoins.'),
              ),
              leftReason: v.pipe(
                v.picklist(['reported', 'timeout']),
                v.description(
                  "How the departure was recorded. `reported` means the member's client reported it; `timeout` means the member's presence heartbeat stopped.",
                ),
              ),
              lastSeenAt: v.string(),
              ringingAt: v.pipe(v.string(), v.description('When the member was last rung.')),
            }),
          ),
        ),
        messages: v.partial(v.object({ started: v.string() })),
        status: v.pipe(v.number(), v.integer()),
        anonymousUsers: v.pipe(v.number(), v.integer()),
        createdAt: v.string(),
        providerName: v.string(),
        ringing: v.boolean(),
        title: v.string(),
        rid: v.string(),
        createdBy: v.partial(v.object({ _id: v.string(), name: v.string(), username: v.string() })),
        _updatedAt: v.string(),
        url: v.string(),
        capabilities: v.partial(
          v.object({
            mic: v.boolean(),
            cam: v.boolean(),
            title: v.boolean(),
            persistentChat: v.boolean(),
            embedded: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider renders the call embedded in Rocket.Chat instead of opening an external URL.',
              ),
            ),
          }),
        ),
        chatAccess: v.pipe(
          v.partial(
            v.object({
              rid: v.pipe(
                v.string(),
                v.description(
                  "The ID of the room that holds the call chat, either the conference's room or its discussion.",
                ),
              ),
              name: v.pipe(v.string(), v.description('The display name of that room.')),
              type: v.pipe(v.string(), v.description('The room type.')),
              membersWithoutAccess: v.pipe(
                v.array(v.string()),
                v.description('The user IDs of conference members who cannot read the call chat.'),
              ),
              canInvite: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the room can take new members. When `false`, use the `discussion` mode of `video-conference.share-chat`.',
                ),
              ),
            }),
          ),
          v.description('Where the call chat is and which conference members cannot read it.'),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.partial(
      v.object({
        data: v.array(v.partial(v.object({ key: v.string(), label: v.string() }))),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      roomId: v.pipe(
        v.string(),
        v.description('Enter the room ID where you want to start the video call.'),
        v.metadata({ examples: ['674eca3e43725ce31dd9a2e8'] }),
      ),
      title: v.optional(v.pipe(v.string(), v.description('Enter a title for the video call.'))),
      allowRinging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to enable ringing for direct calls (requires `videoconf-ring-users` permission; by default admin, users, moderators, and owners have this permission).',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            type: v.string(),
            callId: v.string(),
            rid: v.string(),
            providerName: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      callId: v.pipe(
        v.string(),
        v.description('Enter the video conference call ID that you want to join.'),
        v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
      ),
      state: v.optional(
        v.pipe(
          v.partial(
            v.object({
              mic: v.pipe(
                v.boolean(),
                v.description('Whether the microphone starts muted or unmuted.'),
              ),
              cam: v.pipe(
                v.boolean(),
                v.description('Whether the camera starts enabled or disabled.'),
              ),
            }),
          ),
          v.description('Object containing initial device states.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        url: v.pipe(
          v.string(),
          v.description(
            'The URL to open the call. Empty for providers that render the call embedded in Rocket.Chat.',
          ),
        ),
        providerName: v.string(),
        callId: v.pipe(v.string(), v.description('The video conference call ID.')),
        rid: v.pipe(v.string(), v.description('The ID of the room the call belongs to.')),
        success: v.boolean(),
      }),
    ),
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
  .input(
    v.object({
      callId: v.pipe(
        v.string(),
        v.description('Enter the call ID that you want to cancel.'),
        v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .input(
    v.strictObject({
      callId: v.pipe(
        v.string(),
        v.description('The video conference call ID.'),
        v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .input(
    v.strictObject({
      callId: v.pipe(
        v.string(),
        v.description('The video conference call ID.'),
        v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .input(
    v.strictObject({
      callId: v.pipe(
        v.string(),
        v.description('The video conference call ID.'),
        v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.strictObject({
      callId: v.pipe(
        v.string(),
        v.description('The video conference call ID.'),
        v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
      ),
      userId: v.pipe(
        v.string(),
        v.description('The user ID (not the username) of the conference member to ring.'),
        v.metadata({ examples: ['kP3wQz8LmNvT5rXyB'] }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        rang: v.pipe(v.boolean(), v.description('Whether the member was rung.')),
        success: v.boolean(),
      }),
    ),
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
    v.strictObject({
      callId: v.pipe(
        v.string(),
        v.description('The video conference call ID.'),
        v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
      ),
      users: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(10)),
        v.description(
          'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
        ),
        v.metadata({ examples: [['sam.okafor', 'lee.chen']] }),
      ),
      ring: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether to ring the people being added. Defaults to `false`. Ringing also requires the `videoconf-ring-users` permission; without it, the users are added without being rung.',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        added: v.pipe(
          v.array(v.string()),
          v.description('The user IDs of the members that were added.'),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.strictObject({
      callId: v.pipe(
        v.string(),
        v.description('The video conference call ID.'),
        v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The new conference title. Leading and trailing spaces are removed.'),
        v.metadata({ examples: ['Sprint planning'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.strictObject({
      callId: v.pipe(
        v.string(),
        v.description('The video conference call ID.'),
        v.metadata({ examples: ['697887e3c8b0533020781a4a'] }),
      ),
      mode: v.pipe(
        v.picklist(['invite', 'discussion']),
        v.description(
          'How to give members access to the call chat:\n* `invite`: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.\n* `discussion`: Move the chat to a new discussion that includes the conference members. Requires discussions to be enabled and the `start-discussion` or `start-discussion-other-user` permission.',
        ),
        v.metadata({ examples: ['discussion'] }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        rid: v.pipe(v.string(), v.description('The ID of the room that holds the call chat.')),
        success: v.boolean(),
      }),
    ),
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
    v.partial(
      v.object({
        calls: v.array(
          v.partial(
            v.object({
              callId: v.string(),
              name: v.pipe(
                v.string(),
                v.description(
                  'The conference title, or the room name if the conference has no title.',
                ),
              ),
              createdAt: v.string(),
              usersCount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of people in the call now.'),
              ),
              participants: v.pipe(
                v.array(
                  v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                ),
                v.description(
                  'Some of the people in the call. The list is capped by the server; use `usersCount` for the total.',
                ),
              ),
              joined: v.pipe(v.boolean(), v.description('Whether you are in the call.')),
              declined: v.pipe(v.boolean(), v.description('Whether you declined the call.')),
              ringingAt: v.pipe(
                v.string(),
                v.description('When you were last rung for this call.'),
              ),
            }),
          ),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.partial(
      v.object({
        calls: v.pipe(
          v.array(
            v.partial(
              v.object({
                _id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Unique identifier of the call.'),
                  v.metadata({ examples: ['9f44ec94-2046-4fac-976b-fa8b0e022b08'] }),
                ),
                service: v.pipe(
                  v.literal('webrtc'),
                  v.description('Underlying media service powering the call.'),
                  v.metadata({ examples: ['webrtc'] }),
                ),
                kind: v.pipe(
                  v.literal('direct'),
                  v.description('Call topology.'),
                  v.metadata({ examples: ['direct'] }),
                ),
                state: v.pipe(
                  v.picklist(['ringing', 'active']),
                  v.description(
                    'Current lifecycle state of the call.\n- `ringing` : invitation sent, callee has not yet answered.\n- `active` : call accepted and media is flowing.\n',
                  ),
                  v.metadata({ examples: ['ringing'] }),
                ),
                createdBy: v.pipe(
                  v.partial(
                    v.object({
                      type: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
                      id: v.pipe(
                        v.string(),
                        v.description('Rocket.Chat user id.'),
                        v.metadata({ examples: ['aEGCdnFoBFCFNdiyX'] }),
                      ),
                      contractId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description(
                          'Device/session contract id registered with the media-call service.',
                        ),
                        v.metadata({ examples: ['7b96e74d-1e01-412a-8bcb-145db1bc9ac4'] }),
                      ),
                    }),
                  ),
                  v.description('The actor who created the call.'),
                ),
                createdAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('When the call record was created on the server.'),
                  v.metadata({ examples: ['2026-04-30T13:30:53.165Z'] }),
                ),
                caller: v.pipe(
                  v.partial(
                    v.object({
                      type: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
                      id: v.pipe(v.string(), v.metadata({ examples: ['aEGCdnFoBFCFNdiyX'] })),
                      contractId: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['7b96e74d-1e01-412a-8bcb-145db1bc9ac4'] }),
                      ),
                      displayName: v.pipe(v.string(), v.metadata({ examples: ['Funke Olasupo'] })),
                      username: v.pipe(v.string(), v.metadata({ examples: ['funke.olasupo'] })),
                    }),
                  ),
                  v.description('The party initiating the call. Always carries `contractId`.'),
                ),
                callee: v.pipe(
                  v.partial(
                    v.object({
                      type: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
                      id: v.pipe(v.string(), v.metadata({ examples: ['iaZWAXecuCuBx4FnX'] })),
                      contractId: v.pipe(
                        v.string(),
                        v.description('Set once the call is accepted.'),
                        v.metadata({ examples: ['7488b84e-e096-46fb-8d62-1e6e3db479c9'] }),
                      ),
                      displayName: v.pipe(v.string(), v.metadata({ examples: ['Agent1'] })),
                      username: v.pipe(v.string(), v.metadata({ examples: ['agent1'] })),
                    }),
                  ),
                  v.description(
                    'The party being called. `contractId` is omitted while\nthe call is `ringing` (no device has answered yet)\nand populated once accepted.\n',
                  ),
                ),
                expiresAt: v.pipe(
                  v.string(),
                  v.description(
                    'When the current state will expire if no further activity occurs.',
                  ),
                  v.metadata({ examples: ['2026-04-30T13:33:12.993Z'] }),
                ),
                uids: v.pipe(
                  v.array(v.string()),
                  v.description('User IDs of every participant in the call.'),
                  v.metadata({ examples: [['aEGCdnFoBFCFNdiyX', 'iaZWAXecuCuBx4FnX']] }),
                ),
                ended: v.pipe(
                  v.boolean(),
                  v.description('Always `false` for entries returned by this endpoint.'),
                  v.metadata({ examples: [false] }),
                ),
                callerRequestedId: v.pipe(
                  v.string(),
                  v.description('Client-supplied correlation id for the call request.'),
                  v.metadata({
                    examples: [
                      '7b96e74d-1e01-412a-8bcb-145db1bc9ac4-38b61a15-8c41-4ee4-be75-977c48cd94ea',
                    ],
                  }),
                ),
                features: v.pipe(
                  v.array(v.string()),
                  v.description('Feature flags negotiated for this call.'),
                  v.metadata({ examples: [['audio', 'screen-share', 'transfer', 'hold']] }),
                ),
                _updatedAt: v.pipe(
                  v.string(),
                  v.description('When the call record was last updated.'),
                  v.metadata({ examples: ['2026-04-30T13:31:12.993Z'] }),
                ),
                acceptedAt: v.pipe(
                  v.string(),
                  v.description('Set once the callee accepts. Absent while ringing.'),
                  v.metadata({ examples: ['2026-04-30T13:31:10.070Z'] }),
                ),
                activatedAt: v.pipe(
                  v.string(),
                  v.description('Set once media becomes active. Absent while ringing.'),
                  v.metadata({ examples: ['2026-04-30T13:31:12.698Z'] }),
                ),
              }),
            ),
          ),
          v.description('All in-flight calls the authenticated user participates in.'),
        ),
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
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
  .input(v.object({ callId: v.string() }))
  .output(
    v.partial(
      v.object({
        call: v.partial(
          v.object({
            _id: v.pipe(v.string(), v.description('The media call ID.')),
            service: v.literal('webrtc'),
            kind: v.literal('direct'),
            state: v.picklist(['none', 'ringing', 'accepted', 'active', 'hangup']),
            createdBy: v.pipe(v.object({}), v.description('The actor who created the call.')),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            caller: v.pipe(
              v.partial(
                v.object({
                  type: v.string(),
                  id: v.string(),
                  contractId: v.string(),
                  displayName: v.string(),
                  username: v.string(),
                  sipExtension: v.string(),
                }),
              ),
              v.description('The party that started the call. `type` is `user` or `sip`.'),
            ),
            callee: v.pipe(
              v.partial(
                v.object({
                  type: v.string(),
                  id: v.string(),
                  contractId: v.string(),
                  displayName: v.string(),
                  username: v.string(),
                  sipExtension: v.string(),
                }),
              ),
              v.description('The party being called. `type` is `user` or `sip`.'),
            ),
            ended: v.boolean(),
            endedBy: v.object({}),
            endedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            hangupReason: v.string(),
            expiresAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            acceptedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            activatedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            uids: v.pipe(
              v.array(v.string()),
              v.description('The user IDs of the call participants.'),
            ),
            features: v.array(v.string()),
            sipCallId: v.pipe(
              v.string(),
              v.description(
                'The SIP Call-ID of an external call. Present only for calls that went through SIP.',
              ),
            ),
            _updatedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      auditions: v.pipe(
        v.array(
          v.strictObject({
            _id: v.string(),
            _updatedAt: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            ts: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            results: v.number(),
            u: v.strictObject({
              _id: v.string(),
              username: v.optional(v.string()),
              name: v.optional(v.string()),
              avatarETag: v.optional(v.string()),
            }),
            fields: v.strictObject({
              type: v.string(),
              msg: v.optional(v.nullable(v.string())),
              startDate: v.optional(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              ),
              endDate: v.optional(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              ),
              rids: v.optional(v.nullable(v.array(v.string()))),
              room: v.optional(v.nullable(v.string())),
              users: v.optional(v.nullable(v.array(v.string()))),
              visitor: v.optional(v.nullable(v.string())),
              agent: v.optional(v.nullable(v.string())),
              filters: v.optional(v.nullable(v.string())),
            }),
          }),
        ),
        v.description('The audit log entries recorded in the requested period.'),
      ),
      success: v.boolean(),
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
    v.strictObject({
      rid: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the room to search in. Optional.'),
          v.metadata({ examples: ['GENERAL'] }),
        ),
      ),
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The beginning of the period to search, as an ISO date string.'),
        v.metadata({ examples: ['2026-08-01T00:00:00.000Z'] }),
      ),
      endDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end of the period to search, as an ISO date string.'),
        v.metadata({ examples: ['2026-08-20T23:59:59.999Z'] }),
      ),
      users: v.pipe(
        v.array(v.string()),
        v.description('The usernames whose messages are audited.'),
        v.metadata({ examples: [['dana.reyes']] }),
      ),
      msg: v.pipe(
        v.nullable(v.string()),
        v.description('The text to search for in the messages.'),
        v.metadata({ examples: ['incident report'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The audit target. Use `u` for users, `d` for a direct message, or `l` for Omnichannel rooms. When `rid` is provided, the room ID determines the target.',
        ),
        v.metadata({ examples: ['u'] }),
      ),
      visitor: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The ID of the Omnichannel visitor to audit.'),
          v.metadata({ examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'] }),
        ),
      ),
      agent: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The ID of the Omnichannel agent to audit.'),
          v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] }),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      messages: v.pipe(
        v.array(
          v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              msg: v.string(),
              ts: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
            }),
          ),
        ),
        v.description('The messages matching the audit search.'),
      ),
      success: v.boolean(),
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
    v.strictObject({
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The beginning of the period to search, as an ISO date string.'),
        v.metadata({ examples: ['2026-08-01T00:00:00.000Z'] }),
      ),
      endDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end of the period to search, as an ISO date string.'),
        v.metadata({ examples: ['2026-08-20T23:59:59.999Z'] }),
      ),
      users: v.pipe(
        v.array(v.string()),
        v.description('The usernames associated with the audit search.'),
        v.metadata({ examples: [['dana.reyes']] }),
      ),
      msg: v.pipe(
        v.nullable(v.string()),
        v.description('The text to search for in the messages.'),
        v.metadata({ examples: ['refund'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The audit type recorded in the audit log.'),
        v.metadata({ examples: ['u'] }),
      ),
      visitor: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The ID of the Omnichannel visitor to audit.'),
          v.metadata({ examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'] }),
        ),
      ),
      agent: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The ID of the Omnichannel agent to audit.'),
          v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] }),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      messages: v.pipe(
        v.array(
          v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              msg: v.string(),
              ts: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
            }),
          ),
        ),
        v.description('The Omnichannel messages matching the audit search.'),
      ),
      success: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
