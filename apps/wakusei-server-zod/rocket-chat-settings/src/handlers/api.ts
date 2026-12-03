import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      _id: z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      settings: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            value: z.xor([z.boolean(), z.string()]).exactOptional(),
          }),
        )
        .exactOptional(),
      count: z.int().exactOptional(),
      offset: z.int().exactOptional(),
      total: z.int().exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.strictObject({
      services: z.array(
        z.object({
          _id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          clientId: z.string().exactOptional(),
          buttonLabelText: z.string().exactOptional(),
          buttonColor: z.string().exactOptional(),
          buttonLabelColor: z.string().exactOptional(),
          custom: z.boolean().exactOptional(),
          service: z.string().exactOptional(),
          serverURL: z.string().exactOptional(),
          tokenPath: z.string().exactOptional(),
          identityPath: z.string().exactOptional(),
          authorizePath: z.string().exactOptional(),
          scope: z.string().exactOptional(),
          loginStyle: z.string().exactOptional(),
          tokenSentVia: z.string().exactOptional(),
          identityTokenSentVia: z.string().exactOptional(),
          usernameField: z.string().exactOptional(),
          mergeUsers: z.boolean().exactOptional(),
          hideButtonOnMobile: z
            .boolean()
            .meta({
              description:
                "Whether mobile clients should hide the service's login button. For SAML, this is always `true`.",
            })
            .exactOptional(),
          clientConfig: z
            .object({
              provider: z
                .string()
                .meta({ description: 'The configured SAML provider name.' })
                .exactOptional(),
            })
            .meta({ description: 'Client configuration for the login service.' })
            .exactOptional(),
          entryPoint: z
            .string()
            .meta({ description: 'The URL where Rocket.Chat sends SAML authentication requests.' })
            .exactOptional(),
          idpSLORedirectURL: z
            .string()
            .meta({
              description:
                'The identity provider URL where Rocket.Chat sends SAML logout requests.',
            })
            .exactOptional(),
          usernameNormalize: z.enum(['None', 'Lowercase']).exactOptional(),
          immutableProperty: z.enum(['Username', 'EMail']).exactOptional(),
          generateUsername: z.boolean().exactOptional(),
          debug: z.boolean().exactOptional(),
          nameOverwrite: z.boolean().exactOptional(),
          mailOverwrite: z.boolean().exactOptional(),
          issuer: z
            .string()
            .meta({ description: 'The SAML service provider issuer.' })
            .exactOptional(),
          logoutBehaviour: z.enum(['SAML', 'Local']).exactOptional(),
          defaultUserRole: z.string().exactOptional(),
          signatureValidationType: z
            .enum(['All', 'Response', 'Assertion', 'Either', 'None'])
            .exactOptional(),
          validateLogoutRequestSignature: z.boolean().exactOptional(),
          validateLogoutResponseSignature: z.boolean().exactOptional(),
          userDataFieldMap: z
            .string()
            .meta({
              description: 'A JSON string that maps SAML user fields to Rocket.Chat user fields.',
            })
            .exactOptional(),
          allowedClockDrift: z.number().exactOptional(),
          channelsAttributeUpdate: z.boolean().exactOptional(),
          includePrivateChannelsInUpdate: z.boolean().exactOptional(),
          customAuthnContext: z.string().exactOptional(),
          authnContextComparison: z.enum(['better', 'exact', 'maximum', 'minimum']).exactOptional(),
          identifierFormat: z.string().exactOptional(),
          nameIDPolicyTemplate: z.string().exactOptional(),
          authnContextTemplate: z.string().exactOptional(),
          authRequestTemplate: z.string().exactOptional(),
          logoutResponseTemplate: z.string().exactOptional(),
          logoutRequestTemplate: z.string().exactOptional(),
          metadataCertificateTemplate: z.string().exactOptional(),
          metadataTemplate: z.string().exactOptional(),
        }),
      ),
      success: z.literal(true),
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
    z.object({
      includeDefaults: z.stringbool().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      settings: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            value: z.xor([z.boolean(), z.string()]).exactOptional(),
          }),
        )
        .exactOptional(),
      count: z.int().exactOptional(),
      offset: z.int().exactOptional(),
      total: z.int().exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      settings: z
        .array(
          z.object({
            _id: z.string().meta({ description: 'The unique ID of the setting.' }),
            value: z
              .any()
              .meta({
                description:
                  'The value to set for the setting. The accepted type depends on the setting.',
              }),
          }),
        )
        .min(1)
        .meta({ description: 'The list of settings to update.' }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      name: z
        .string()
        .meta({
          description: 'The name of the custom OAuth method that you want to add.',
          examples: ['MyCustomOAuth'],
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.strictObject({
      name: z
        .string()
        .meta({
          description: 'The name of the custom OAuth service that you want to remove.',
          examples: ['myProvider'],
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
  .output(z.object({ success: z.boolean().exactOptional() }))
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
  .input(z.object({ _id: z.string() }))
  .output(
    z.object({
      _id: z.string().exactOptional(),
      value: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
    }),
  )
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
    z.object({
      _id: z.string(),
      value: z
        .string()
        .meta({ description: 'The value to update the setting.', examples: ['My Workspace'] }),
      color: z
        .string()
        .meta({ description: 'The color code to update the setting.', examples: ['#04436A'] })
        .exactOptional(),
      editor: z
        .string()
        .meta({
          description: 'The editor key, with color value. Required, if color was set.',
          examples: ['color'],
        })
        .exactOptional(),
      execute: z
        .boolean()
        .meta({ description: 'To trigger a action-button.', examples: [true] })
        .exactOptional(),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      settings: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            type: z.string().exactOptional(),
            value: z.any().exactOptional(),
            values: z
              .array(
                z.object({
                  key: z.string().exactOptional(),
                  i18nLabel: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            wizard: z
              .object({ step: z.int().exactOptional(), order: z.int().exactOptional() })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The settings shown in the setup wizard.' })
        .exactOptional(),
      serverAlreadyRegistered: z
        .boolean()
        .meta({
          description: 'Whether the workspace is already registered with Rocket.Chat Cloud.',
        })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      configurations: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            service: z.string().exactOptional(),
            clientId: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      token: z
        .string()
        .meta({
          description: 'The registration token from your Rocket.Chat Cloud account.',
          examples: ['5f03461b-9073-41e5-986d-e70f4d6ecbd1'],
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({ cloudBlob: z.string().meta({ description: 'Enter the workspace deployment ID.' }) }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      registrationStatus: z
        .object({
          workspaceRegistered: z
            .boolean()
            .meta({
              description:
                'Whether the workspace has an active Cloud Client ID and Secret configured.',
            })
            .exactOptional(),
          workspaceId: z
            .string()
            .meta({ description: "The workspace's Rocket.Chat Cloud ID." })
            .exactOptional(),
          uniqueId: z
            .string()
            .meta({ description: "The workspace's unique installation ID." })
            .exactOptional(),
          token: z.string().exactOptional(),
          email: z
            .string()
            .meta({ description: 'The registered organization email on Rocket.Chat Cloud.' })
            .exactOptional(),
        })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      registerData: z
        .string()
        .meta({ description: 'The base64-encoded workspace registration payload.' })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
  .input(z.object({ url: z.string() }))
  .output(z.object({ success: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DnsResolveSrv = os
  .route({
    method: 'POST',
    path: '/api/v1/dns.resolve.srv',
    tags: ['DNS'],
    summary: 'Resolve DNS URL Records',
    description: 'Resolves DNS URL records for a hostname.',
  })
  .input(z.object({ url: z.string() }))
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      public_key: z.string().exactOptional(),
      private_key: z.string().exactOptional(),
      success: z.boolean().exactOptional(),
    }),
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
  .input(z.object({ rid: z.string() }))
  .output(
    z.object({
      users: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            e2e: z.object({ public_key: z.string().exactOptional() }).exactOptional(),
          }),
        )
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      rid: z.string().meta({ description: 'The room ID.' }),
      keyID: z
        .string()
        .meta({ description: 'The key that you want to set for the room. Enter a unique string.' }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1E2eSetUserPublicAndPrivateKeys = os
  .route({
    method: 'POST',
    path: '/api/v1/e2e.setUserPublicAndPrivateKeys',
    tags: ['E2E'],
    summary: 'Set User Key',
  })
  .input(
    z.object({
      public_key: z.string().meta({ description: 'Enter a unique string as your public key.' }),
      private_key: z.string().meta({ description: 'Enter a unique string as your private key.' }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1E2eUpdateGroupKey = os
  .route({
    method: 'POST',
    path: '/api/v1/e2e.updateGroupKey',
    tags: ['E2E'],
    summary: 'Update User E2E Key in Room',
  })
  .input(
    z.object({
      uid: z.string().meta({ description: 'The user ID whose key you want to update.' }),
      rid: z.string().meta({ description: 'The room ID.' }),
      key: z.string().meta({ description: 'The updated key.' }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      rid: z.string().meta({ description: 'The room ID.', examples: ['wCiXndNp5NqNY3uCc'] }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      rid: z.string().meta({ description: 'The room ID.', examples: ['wCiXndNp5NqNY3uCc'] }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      roomIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(
    z.object({
      usersWaitingForE2EKeys: z
        .record(
          z.string(),
          z.array(
            z.object({ _id: z.string().exactOptional(), public_key: z.string().exactOptional() }),
          ),
        )
        .meta({
          description:
            "An object keyed by room ID. Each value lists the users waiting for that room's key.",
        })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      usersSuggestedGroupKeys: z
        .record(
          z.string(),
          z.array(
            z.object({
              _id: z
                .string()
                .meta({
                  description: 'The ID of the user to suggest the key to.',
                  examples: ['XycfA5CetCPuEjqxw'],
                }),
              key: z
                .string()
                .meta({
                  description: "The room key, encrypted with the user's E2E public key.",
                  examples: ['8ee4c64e1012bm9lbmNyeXB0ZWQta2V5'],
                }),
              oldKeys: z
                .array(
                  z.object({
                    e2eKeyId: z
                      .string()
                      .meta({
                        description: 'The ID of the previous room key.',
                        examples: ['3f2a9c1b7d4e'],
                      })
                      .exactOptional(),
                    ts: z
                      .string()
                      .meta({
                        description:
                          'The date and time the key was replaced, as an ISO 8601 string.',
                        examples: ['2026-01-15T10:30:00.000Z'],
                      })
                      .exactOptional(),
                    E2EKey: z
                      .string()
                      .meta({
                        description:
                          "The previous room key, encrypted with the user's E2E public key.",
                        examples: ['3f2a9c1b7d4eb2xkLWVuY3J5cHRlZC1rZXk'],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    "Optional. The room's previous keys, encrypted for the user, so the user can read older messages.",
                })
                .exactOptional(),
            }),
          ),
        )
        .meta({
          description:
            'An object keyed by room ID. Each value is an array of the users to suggest a key to in that room.',
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      rid: z.string().meta({ description: 'The room ID.', examples: ['wCiXndNp5NqNY3uCc'] }),
      e2eKey: z
        .string()
        .meta({
          description: "The new room key, encrypted with the authenticated user's E2E public key.",
          examples: ['9b7c2e4f1a6dbmV3LWVuY3J5cHRlZC1rZXk'],
        }),
      e2eKeyId: z
        .string()
        .meta({ description: 'The ID of the new room key.', examples: ['9b7c2e4f1a6d'] }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      binaryContent: z.string().meta({ description: 'The uploaded file.' }),
      importerKey: z
        .string()
        .meta({
          description:
            'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
        }),
      fileName: z.string().meta({ description: 'The name of the file to be imported.' }),
      contentType: z
        .string()
        .meta({
          description:
            'The imported file [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types).',
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      fileUrl: z
        .string()
        .meta({ description: 'The url of the file. It must start with `http` or `https`.' }),
      importerKey: z
        .string()
        .meta({
          description:
            'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      input: z
        .object({
          users: z
            .object({
              all: z
                .boolean()
                .meta({ description: 'Set to `true` to import all users.' })
                .exactOptional(),
              list: z
                .array(z.string())
                .meta({
                  description: 'When `all` is false, list the record IDs of users to be imported.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'An object of the users to be imported. If `all` is true, `list` is ignored.',
            }),
          channels: z
            .object({
              all: z
                .boolean()
                .meta({ description: 'Set to `true` to import all channels.' })
                .exactOptional(),
              list: z
                .array(z.string())
                .meta({
                  description:
                    'When `all` is false, list the record IDs of channels to be imported.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'An object of the channels to import. If `all` is true, `list` is ignored.',
            }),
        })
        .meta({ description: 'The input object contains two arrays: `users` and `channels`.' }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      users: z.array(z.object({})).exactOptional(),
      channels: z.array(z.object({})).exactOptional(),
      message_count: z.int().exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      key: z.string().exactOptional(),
      name: z.string().exactOptional(),
      step: z.string().exactOptional(),
      count: z
        .object({ completed: z.int().exactOptional(), total: z.int().exactOptional() })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.array(
      z.object({
        _id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        importerKey: z.string().exactOptional(),
        ts: z.int().exactOptional(),
        status: z.string().exactOptional(),
        valid: z.boolean().exactOptional(),
        user: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
      }),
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
  .output(z.object({ success: z.boolean().exactOptional(), count: z.int().exactOptional() }))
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
  .output(z.object({ success: z.boolean().exactOptional(), count: z.int().exactOptional() }))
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
    z.object({
      success: z.boolean().exactOptional(),
      operation: z
        .object({
          _id: z.string().exactOptional(),
          type: z.string().exactOptional(),
          importerKey: z.string().exactOptional(),
          ts: z.int().exactOptional(),
          status: z.string().exactOptional(),
          valid: z.boolean().exactOptional(),
          user: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        })
        .exactOptional(),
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
  .output(z.array(z.object({ key: z.string().exactOptional(), name: z.string().exactOptional() })))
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
    z.object({
      operation: z
        .object({
          _id: z.string().exactOptional(),
          type: z.string().exactOptional(),
          importerKey: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          status: z.string().exactOptional(),
          valid: z.boolean().exactOptional(),
          user: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      users: z
        .array(
          z.object({
            username: z.string().meta({ description: 'The user name.' }).exactOptional(),
            emails: z.array(z.string()).meta({ description: 'The user email addresses.' }),
            importIds: z
              .array(z.string())
              .meta({ description: 'A list of IDs that can identify the user.' }),
            name: z.string().meta({ description: "The user's display name." }).exactOptional(),
            password: z
              .string()
              .meta({ description: 'A password to assign to this user.' })
              .exactOptional(),
            utcOffset: z
              .number()
              .meta({ description: "The user's timezone, in number of hours relative to UTC." })
              .exactOptional(),
            roles: z
              .array(z.string())
              .meta({ description: 'A list of roles to assign to the user' })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'The user type, must be either "user" or "bot".' })
              .exactOptional(),
            bio: z.string().meta({ description: "The user's profile bio." }).exactOptional(),
            deleted: z
              .boolean()
              .meta({ description: 'Was the user deleted from the previous system?' })
              .exactOptional(),
            avatarUrl: z
              .string()
              .meta({ description: "A URL pointing to the user's avatar picture." })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      state: z.string().exactOptional(),
      operation: z
        .object({
          _id: z.string().exactOptional(),
          type: z.string().exactOptional(),
          importerKey: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          status: z.string().exactOptional(),
          valid: z.boolean().exactOptional(),
          user: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          count: z
            .object({ total: z.int().exactOptional(), users: z.int().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      instances: z
        .array(
          z.object({
            address: z.string().exactOptional(),
            currentStatus: z
              .object({
                connected: z.boolean().exactOptional(),
                lastHeartbeatTime: z.int().exactOptional(),
                local: z.boolean().exactOptional(),
              })
              .exactOptional(),
            instanceRecord: z
              .object({
                _id: z.string().exactOptional(),
                _createdAt: z.string().exactOptional(),
                _updatedAt: z.string().exactOptional(),
                extraInformation: z
                  .object({
                    host: z.string().exactOptional(),
                    port: z.string().exactOptional(),
                    tcpPort: z.int().exactOptional(),
                    os: z
                      .object({
                        type: z.string().exactOptional(),
                        platform: z.string().exactOptional(),
                        arch: z.string().exactOptional(),
                        release: z.string().exactOptional(),
                        uptime: z.number().exactOptional(),
                        loadavg: z.array(z.number()).exactOptional(),
                        totalmem: z.int().exactOptional(),
                        freemem: z.int().exactOptional(),
                        cpus: z.int().exactOptional(),
                      })
                      .exactOptional(),
                    nodeVersion: z.string().exactOptional(),
                    conns: z.int().exactOptional(),
                  })
                  .exactOptional(),
                name: z.string().exactOptional(),
                pid: z.int().exactOptional(),
              })
              .exactOptional(),
            broadcastAuth: z.boolean().exactOptional(),
          }),
        )
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      oldest: z.string().exactOptional(),
      latest: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.any().exactOptional(),
    }),
  )
  .output(
    z.object({
      reports: z
        .array(
          z.object({
            rooms: z
              .array(
                z.object({
                  _id: z.string().exactOptional(),
                  t: z.string().exactOptional(),
                  federated: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            count: z.int().exactOptional(),
            message: z.string().exactOptional(),
            msgId: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
            userId: z.string().exactOptional(),
            isUserDeleted: z.boolean().exactOptional(),
          }),
        )
        .exactOptional(),
      count: z.int().exactOptional(),
      offset: z.int().exactOptional(),
      total: z.int().exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.any().exactOptional(),
      userId: z.string(),
    }),
  )
  .output(
    z.object({
      user: z
        .object({
          _id: z.string().exactOptional(),
          username: z.string().exactOptional(),
          name: z.string().exactOptional(),
        })
        .exactOptional(),
      messages: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            message: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            room: z
              .object({ _id: z.string().exactOptional(), t: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      count: z.int().exactOptional(),
      total: z.int().exactOptional(),
      offset: z.int().exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.any().exactOptional(),
      msgId: z.string(),
    }),
  )
  .output(
    z.object({
      reports: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            description: z.string().exactOptional(),
            reportedBy: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
                createdAt: z.string().exactOptional(),
              })
              .exactOptional(),
            room: z
              .object({ _id: z.string().exactOptional(), t: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      count: z.int().exactOptional(),
      offset: z.int().exactOptional(),
      total: z.int().exactOptional(),
      success: z.boolean().exactOptional(),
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
  .input(z.object({ reportId: z.string() }))
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      userId: z
        .string()
        .meta({
          description:
            'The ID of the user whose reports to dismiss. This parameter is required if `msgId` is not provided.',
          examples: ['BsNr28znDkG8aeo7W'],
        })
        .exactOptional(),
      msgId: z
        .string()
        .meta({
          description:
            'The ID of the message which reports to dismiss. This parameter is required if `userId` is not provided.',
          examples: ['7aDSXtjMA3KPWxdt2'],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      userId: z
        .string()
        .meta({
          description: 'The ID of the user whose reports to dismiss.',
          examples: ['BsNr28znDkG8aeo7W'],
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      userId: z
        .string()
        .meta({
          description:
            'Enter the user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
          examples: ['qHWhoJwwgk4bwcoNq'],
        }),
      reason: z
        .string()
        .meta({ description: 'Enter a reason for dismissing the reported user.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
  .input(z.object({ userId: z.string().meta({ examples: ['Ahgf5k9Ca4YEdMjwX'] }) }))
  .output(
    z.object({
      user: z
        .object({
          _id: z.string().exactOptional(),
          createdAt: z.string().exactOptional(),
          username: z.string().exactOptional(),
          emails: z
            .array(
              z.object({
                address: z.string().exactOptional(),
                verified: z.boolean().exactOptional(),
              }),
            )
            .exactOptional(),
          roles: z.array(z.string()).exactOptional(),
          active: z.boolean().exactOptional(),
          name: z.string().exactOptional(),
          avatarETag: z.string().exactOptional(),
        })
        .exactOptional(),
      reports: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            description: z.string().exactOptional(),
            reportedBy: z
              .object({
                _id: z.string().exactOptional(),
                name: z.string().exactOptional(),
                username: z.string().exactOptional(),
                createdAt: z.string().exactOptional(),
              })
              .exactOptional(),
            reportedUser: z
              .object({
                _id: z.string().exactOptional(),
                createdAt: z.string().exactOptional(),
                username: z.string().exactOptional(),
                emails: z
                  .array(
                    z.object({
                      address: z.string().exactOptional(),
                      verified: z.boolean().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            ts: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      count: z.int().exactOptional(),
      total: z.int().exactOptional(),
      offset: z.int().exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      reports: z
        .array(
          z.object({
            count: z.int().exactOptional(),
            reportedUser: z
              .object({
                _id: z.string().exactOptional(),
                createdAt: z.string().exactOptional(),
                username: z.string().exactOptional(),
                emails: z
                  .array(
                    z.object({
                      address: z.string().exactOptional(),
                      verified: z.boolean().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            ts: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      count: z.int().exactOptional(),
      offset: z.int().exactOptional(),
      total: z.int().exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      filter: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.any().exactOptional(),
    }),
  )
  .output(
    z.object({
      sessions: z
        .array(
          z.object({
            sessionId: z.string().exactOptional(),
            userId: z.string().exactOptional(),
            device: z
              .object({
                type: z.string().exactOptional(),
                name: z.string().exactOptional(),
                longVersion: z.string().exactOptional(),
                os: z
                  .object({ name: z.string().exactOptional(), version: z.string().exactOptional() })
                  .exactOptional(),
                version: z.string().exactOptional(),
              })
              .exactOptional(),
            host: z.string().exactOptional(),
            ip: z.string().exactOptional(),
            loginAt: z.string().exactOptional(),
            _id: z.string().exactOptional(),
            current: z
              .boolean()
              .meta({
                description: 'Whether the session belongs to the device making the request.',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      total: z.int().exactOptional(),
      count: z.int().exactOptional(),
      offset: z.int().exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      filter: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.any().exactOptional(),
    }),
  )
  .output(
    z.object({
      sessions: z
        .array(
          z.object({
            sessionId: z.string().exactOptional(),
            userId: z.string().exactOptional(),
            device: z
              .object({
                type: z.string().exactOptional(),
                name: z.string().exactOptional(),
                longVersion: z.string().exactOptional(),
                os: z
                  .object({ name: z.string().exactOptional(), version: z.string().exactOptional() })
                  .exactOptional(),
                version: z.string().exactOptional(),
              })
              .exactOptional(),
            host: z.string().exactOptional(),
            ip: z.string().exactOptional(),
            loginAt: z.string().exactOptional(),
            _user: z
              .object({ username: z.string().exactOptional(), name: z.string().exactOptional() })
              .exactOptional(),
            _id: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      total: z.int().exactOptional(),
      count: z.int().exactOptional(),
      offset: z.int().exactOptional(),
      success: z.boolean().exactOptional(),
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
  .input(z.object({ sessionId: z.string() }))
  .output(
    z.object({
      _id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      sessionId: z.string().exactOptional(),
      instanceId: z.string().exactOptional(),
      loginToken: z.string().exactOptional(),
      ip: z.string().exactOptional(),
      host: z.string().exactOptional(),
      device: z
        .object({
          type: z.string().exactOptional(),
          name: z.string().exactOptional(),
          longVersion: z.string().exactOptional(),
          os: z
            .object({ name: z.string().exactOptional(), version: z.string().exactOptional() })
            .exactOptional(),
          version: z.string().exactOptional(),
        })
        .exactOptional(),
      userId: z.string().exactOptional(),
      roles: z.array(z.string()).exactOptional(),
      mostImportantRole: z.string().exactOptional(),
      loginAt: z.string().exactOptional(),
      day: z.int().exactOptional(),
      month: z.int().exactOptional(),
      year: z.int().exactOptional(),
      searchTerm: z.string().exactOptional(),
      createdAt: z.string().exactOptional(),
      _updatedAt: z.string().exactOptional(),
      closedAt: z.string().exactOptional(),
      lastActivityAt: z.string().exactOptional(),
      success: z.boolean().exactOptional(),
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
  .input(z.object({ sessionId: z.string() }))
  .output(
    z.object({
      sessionId: z.string().exactOptional(),
      userId: z.string().exactOptional(),
      device: z
        .object({
          type: z.string().exactOptional(),
          name: z.string().exactOptional(),
          longVersion: z.string().exactOptional(),
          os: z
            .object({ name: z.string().exactOptional(), version: z.string().exactOptional() })
            .exactOptional(),
          version: z.string().exactOptional(),
        })
        .exactOptional(),
      host: z.string().exactOptional(),
      ip: z.string().exactOptional(),
      loginAt: z.string().exactOptional(),
      _user: z
        .object({ name: z.string().exactOptional(), username: z.string().exactOptional() })
        .exactOptional(),
      _id: z.string().exactOptional(),
      success: z.boolean().exactOptional(),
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
  .input(z.object({ sessionId: z.string().meta({ description: 'The session ID.' }) }))
  .output(z.object({ sessionId: z.string().exactOptional(), success: z.boolean().exactOptional() }))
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
    z.object({
      sessionId: z
        .string()
        .meta({ description: 'The session ID.', examples: ['tTouumJMrHMjnedWf'] }),
    }),
  )
  .output(z.object({ sessionId: z.string().exactOptional(), success: z.boolean().exactOptional() }))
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
  .output(z.object({}))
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
    z.object({
      providerName: z.string().exactOptional(),
      capabilities: z
        .object({
          mic: z.boolean().exactOptional(),
          cam: z.boolean().exactOptional(),
          title: z.boolean().exactOptional(),
        })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      roomId: z.string().meta({ examples: ['674eca3e43725ce31dd9a2e8'] }),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            type: z.string().exactOptional(),
            users: z
              .array(
                z.object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  avatarETag: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            messages: z.object({ started: z.string().exactOptional() }).exactOptional(),
            status: z.int().exactOptional(),
            anonymousUsers: z.int().exactOptional(),
            createdAt: z.string().exactOptional(),
            providerName: z.string().exactOptional(),
            ringing: z.boolean().exactOptional(),
            title: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            createdBy: z
              .object({
                _id: z.string().exactOptional(),
                name: z.string().exactOptional(),
                username: z.string().exactOptional(),
              })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            url: z.string().exactOptional(),
            endedAt: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      offset: z.int().exactOptional(),
      count: z.int().exactOptional(),
      total: z.int().exactOptional(),
      success: z.boolean().exactOptional(),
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
  .input(z.object({ callId: z.string().meta({ examples: ['697866d5c8b053302078137a'] }) }))
  .output(
    z.object({
      _id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      users: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
            avatarETag: z.string().exactOptional(),
            ts: z
              .string()
              .meta({ description: 'When the user became a member of the conference.' })
              .exactOptional(),
            joined: z
              .boolean()
              .meta({ description: 'Whether the member joined the call.' })
              .exactOptional(),
            joinedAt: z.string().exactOptional(),
            declined: z
              .boolean()
              .meta({
                description:
                  'Whether the member declined the call. A member can decline and join later.',
              })
              .exactOptional(),
            declinedAt: z.string().exactOptional(),
            leftAt: z
              .string()
              .meta({
                description: 'When the member last left the call. Cleared if the member rejoins.',
              })
              .exactOptional(),
            leftReason: z
              .enum(['reported', 'timeout'])
              .meta({
                description:
                  "How the departure was recorded. `reported` means the member's client reported it; `timeout` means the member's presence heartbeat stopped.",
              })
              .exactOptional(),
            lastSeenAt: z.string().exactOptional(),
            ringingAt: z
              .string()
              .meta({ description: 'When the member was last rung.' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      messages: z.object({ started: z.string().exactOptional() }).exactOptional(),
      status: z.int().exactOptional(),
      anonymousUsers: z.int().exactOptional(),
      createdAt: z.string().exactOptional(),
      providerName: z.string().exactOptional(),
      ringing: z.boolean().exactOptional(),
      title: z.string().exactOptional(),
      rid: z.string().exactOptional(),
      createdBy: z
        .object({
          _id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          username: z.string().exactOptional(),
        })
        .exactOptional(),
      _updatedAt: z.string().exactOptional(),
      url: z.string().exactOptional(),
      capabilities: z
        .object({
          mic: z.boolean().exactOptional(),
          cam: z.boolean().exactOptional(),
          title: z.boolean().exactOptional(),
          persistentChat: z.boolean().exactOptional(),
          embedded: z
            .boolean()
            .meta({
              description:
                'Whether the provider renders the call embedded in Rocket.Chat instead of opening an external URL.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      chatAccess: z
        .object({
          rid: z
            .string()
            .meta({
              description:
                "The ID of the room that holds the call chat, either the conference's room or its discussion.",
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The display name of that room.' }).exactOptional(),
          type: z.string().meta({ description: 'The room type.' }).exactOptional(),
          membersWithoutAccess: z
            .array(z.string())
            .meta({
              description: 'The user IDs of conference members who cannot read the call chat.',
            })
            .exactOptional(),
          canInvite: z
            .boolean()
            .meta({
              description:
                'Whether the room can take new members. When `false`, use the `discussion` mode of `video-conference.share-chat`.',
            })
            .exactOptional(),
        })
        .meta({
          description: 'Where the call chat is and which conference members cannot read it.',
        })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      data: z
        .array(z.object({ key: z.string().exactOptional(), label: z.string().exactOptional() }))
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      roomId: z
        .string()
        .meta({
          description: 'Enter the room ID where you want to start the video call.',
          examples: ['674eca3e43725ce31dd9a2e8'],
        }),
      title: z.string().meta({ description: 'Enter a title for the video call.' }).exactOptional(),
      allowRinging: z
        .boolean()
        .meta({
          description:
            'Whether to enable ringing for direct calls (requires `videoconf-ring-users` permission; by default admin, users, moderators, and owners have this permission).',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          type: z.string().exactOptional(),
          callId: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          providerName: z.string().exactOptional(),
        })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      callId: z
        .string()
        .meta({
          description: 'Enter the video conference call ID that you want to join.',
          examples: ['697887e3c8b0533020781a4a'],
        }),
      state: z
        .object({
          mic: z
            .boolean()
            .meta({ description: 'Whether the microphone starts muted or unmuted.' })
            .exactOptional(),
          cam: z
            .boolean()
            .meta({ description: 'Whether the camera starts enabled or disabled.' })
            .exactOptional(),
        })
        .meta({ description: 'Object containing initial device states.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      url: z
        .string()
        .meta({
          description:
            'The URL to open the call. Empty for providers that render the call embedded in Rocket.Chat.',
        })
        .exactOptional(),
      providerName: z.string().exactOptional(),
      callId: z.string().meta({ description: 'The video conference call ID.' }).exactOptional(),
      rid: z
        .string()
        .meta({ description: 'The ID of the room the call belongs to.' })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
  .input(
    z.object({
      callId: z
        .string()
        .meta({
          description: 'Enter the call ID that you want to cancel.',
          examples: ['697887e3c8b0533020781a4a'],
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.strictObject({
      callId: z
        .string()
        .meta({
          description: 'The video conference call ID.',
          examples: ['697887e3c8b0533020781a4a'],
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.strictObject({
      callId: z
        .string()
        .meta({
          description: 'The video conference call ID.',
          examples: ['697887e3c8b0533020781a4a'],
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.strictObject({
      callId: z
        .string()
        .meta({
          description: 'The video conference call ID.',
          examples: ['697887e3c8b0533020781a4a'],
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.strictObject({
      callId: z
        .string()
        .meta({
          description: 'The video conference call ID.',
          examples: ['697887e3c8b0533020781a4a'],
        }),
      userId: z
        .string()
        .meta({
          description: 'The user ID (not the username) of the conference member to ring.',
          examples: ['kP3wQz8LmNvT5rXyB'],
        }),
    }),
  )
  .output(
    z.object({
      rang: z.boolean().meta({ description: 'Whether the member was rung.' }).exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.strictObject({
      callId: z
        .string()
        .meta({
          description: 'The video conference call ID.',
          examples: ['697887e3c8b0533020781a4a'],
        }),
      users: z
        .array(z.string())
        .min(1)
        .max(10)
        .meta({
          description:
            'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
          examples: [['sam.okafor', 'lee.chen']],
        }),
      ring: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether to ring the people being added. Defaults to `false`. Ringing also requires the `videoconf-ring-users` permission; without it, the users are added without being rung.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      added: z
        .array(z.string())
        .meta({ description: 'The user IDs of the members that were added.' })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.strictObject({
      callId: z
        .string()
        .meta({
          description: 'The video conference call ID.',
          examples: ['697887e3c8b0533020781a4a'],
        }),
      title: z
        .string()
        .min(1)
        .max(200)
        .meta({
          description: 'The new conference title. Leading and trailing spaces are removed.',
          examples: ['Sprint planning'],
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.strictObject({
      callId: z
        .string()
        .meta({
          description: 'The video conference call ID.',
          examples: ['697887e3c8b0533020781a4a'],
        }),
      mode: z
        .enum(['invite', 'discussion'])
        .meta({
          description:
            'How to give members access to the call chat:\n* `invite`: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.\n* `discussion`: Move the chat to a new discussion that includes the conference members. Requires discussions to be enabled and the `start-discussion` or `start-discussion-other-user` permission.',
          examples: ['discussion'],
        }),
    }),
  )
  .output(
    z.object({
      rid: z
        .string()
        .meta({ description: 'The ID of the room that holds the call chat.' })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      calls: z
        .array(
          z.object({
            callId: z.string().exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'The conference title, or the room name if the conference has no title.',
              })
              .exactOptional(),
            createdAt: z.string().exactOptional(),
            usersCount: z
              .int()
              .meta({ description: 'The number of people in the call now.' })
              .exactOptional(),
            participants: z
              .array(
                z.object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                }),
              )
              .meta({
                description:
                  'Some of the people in the call. The list is capped by the server; use `usersCount` for the total.',
              })
              .exactOptional(),
            joined: z
              .boolean()
              .meta({ description: 'Whether you are in the call.' })
              .exactOptional(),
            declined: z
              .boolean()
              .meta({ description: 'Whether you declined the call.' })
              .exactOptional(),
            ringingAt: z
              .string()
              .meta({ description: 'When you were last rung for this call.' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      calls: z
        .array(
          z.object({
            _id: z
              .uuid()
              .meta({
                description: 'Unique identifier of the call.',
                examples: ['9f44ec94-2046-4fac-976b-fa8b0e022b08'],
              })
              .exactOptional(),
            service: z
              .literal('webrtc')
              .meta({
                description: 'Underlying media service powering the call.',
                examples: ['webrtc'],
              })
              .exactOptional(),
            kind: z
              .literal('direct')
              .meta({ description: 'Call topology.', examples: ['direct'] })
              .exactOptional(),
            state: z
              .enum(['ringing', 'active'])
              .meta({
                description:
                  'Current lifecycle state of the call.\n- `ringing` : invitation sent, callee has not yet answered.\n- `active` : call accepted and media is flowing.\n',
                examples: ['ringing'],
              })
              .exactOptional(),
            createdBy: z
              .object({
                type: z
                  .string()
                  .meta({ examples: ['user'] })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'Rocket.Chat user id.', examples: ['aEGCdnFoBFCFNdiyX'] })
                  .exactOptional(),
                contractId: z
                  .uuid()
                  .meta({
                    description:
                      'Device/session contract id registered with the media-call service.',
                    examples: ['7b96e74d-1e01-412a-8bcb-145db1bc9ac4'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The actor who created the call.' })
              .exactOptional(),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'When the call record was created on the server.',
                examples: ['2026-04-30T13:30:53.165Z'],
              })
              .exactOptional(),
            caller: z
              .object({
                type: z
                  .string()
                  .meta({ examples: ['user'] })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ examples: ['aEGCdnFoBFCFNdiyX'] })
                  .exactOptional(),
                contractId: z
                  .string()
                  .meta({ examples: ['7b96e74d-1e01-412a-8bcb-145db1bc9ac4'] })
                  .exactOptional(),
                displayName: z
                  .string()
                  .meta({ examples: ['Funke Olasupo'] })
                  .exactOptional(),
                username: z
                  .string()
                  .meta({ examples: ['funke.olasupo'] })
                  .exactOptional(),
              })
              .meta({ description: 'The party initiating the call. Always carries `contractId`.' })
              .exactOptional(),
            callee: z
              .object({
                type: z
                  .string()
                  .meta({ examples: ['user'] })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ examples: ['iaZWAXecuCuBx4FnX'] })
                  .exactOptional(),
                contractId: z
                  .string()
                  .meta({
                    description: 'Set once the call is accepted.',
                    examples: ['7488b84e-e096-46fb-8d62-1e6e3db479c9'],
                  })
                  .exactOptional(),
                displayName: z
                  .string()
                  .meta({ examples: ['Agent1'] })
                  .exactOptional(),
                username: z
                  .string()
                  .meta({ examples: ['agent1'] })
                  .exactOptional(),
              })
              .meta({
                description:
                  'The party being called. `contractId` is omitted while\nthe call is `ringing` (no device has answered yet)\nand populated once accepted.\n',
              })
              .exactOptional(),
            expiresAt: z
              .string()
              .meta({
                description: 'When the current state will expire if no further activity occurs.',
                examples: ['2026-04-30T13:33:12.993Z'],
              })
              .exactOptional(),
            uids: z
              .array(z.string())
              .meta({
                description: 'User IDs of every participant in the call.',
                examples: [['aEGCdnFoBFCFNdiyX', 'iaZWAXecuCuBx4FnX']],
              })
              .exactOptional(),
            ended: z
              .boolean()
              .meta({
                description: 'Always `false` for entries returned by this endpoint.',
                examples: [false],
              })
              .exactOptional(),
            callerRequestedId: z
              .string()
              .meta({
                description: 'Client-supplied correlation id for the call request.',
                examples: [
                  '7b96e74d-1e01-412a-8bcb-145db1bc9ac4-38b61a15-8c41-4ee4-be75-977c48cd94ea',
                ],
              })
              .exactOptional(),
            features: z
              .array(z.string())
              .meta({
                description: 'Feature flags negotiated for this call.',
                examples: [['audio', 'screen-share', 'transfer', 'hold']],
              })
              .exactOptional(),
            _updatedAt: z
              .string()
              .meta({
                description: 'When the call record was last updated.',
                examples: ['2026-04-30T13:31:12.993Z'],
              })
              .exactOptional(),
            acceptedAt: z
              .string()
              .meta({
                description: 'Set once the callee accepts. Absent while ringing.',
                examples: ['2026-04-30T13:31:10.070Z'],
              })
              .exactOptional(),
            activatedAt: z
              .string()
              .meta({
                description: 'Set once media becomes active. Absent while ringing.',
                examples: ['2026-04-30T13:31:12.698Z'],
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'All in-flight calls the authenticated user participates in.' })
        .exactOptional(),
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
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
  .input(z.object({ callId: z.string() }))
  .output(
    z.object({
      call: z
        .object({
          _id: z.string().meta({ description: 'The media call ID.' }).exactOptional(),
          service: z.literal('webrtc').exactOptional(),
          kind: z.literal('direct').exactOptional(),
          state: z.enum(['none', 'ringing', 'accepted', 'active', 'hangup']).exactOptional(),
          createdBy: z
            .object({})
            .meta({ description: 'The actor who created the call.' })
            .exactOptional(),
          createdAt: z.iso.datetime({ offset: true }).exactOptional(),
          caller: z
            .object({
              type: z.string().exactOptional(),
              id: z.string().exactOptional(),
              contractId: z.string().exactOptional(),
              displayName: z.string().exactOptional(),
              username: z.string().exactOptional(),
              sipExtension: z.string().exactOptional(),
            })
            .meta({ description: 'The party that started the call. `type` is `user` or `sip`.' })
            .exactOptional(),
          callee: z
            .object({
              type: z.string().exactOptional(),
              id: z.string().exactOptional(),
              contractId: z.string().exactOptional(),
              displayName: z.string().exactOptional(),
              username: z.string().exactOptional(),
              sipExtension: z.string().exactOptional(),
            })
            .meta({ description: 'The party being called. `type` is `user` or `sip`.' })
            .exactOptional(),
          ended: z.boolean().exactOptional(),
          endedBy: z.object({}).exactOptional(),
          endedAt: z.iso.datetime({ offset: true }).exactOptional(),
          hangupReason: z.string().exactOptional(),
          expiresAt: z.iso.datetime({ offset: true }).exactOptional(),
          acceptedAt: z.iso.datetime({ offset: true }).exactOptional(),
          activatedAt: z.iso.datetime({ offset: true }).exactOptional(),
          uids: z
            .array(z.string())
            .meta({ description: 'The user IDs of the call participants.' })
            .exactOptional(),
          features: z.array(z.string()).exactOptional(),
          sipCallId: z
            .string()
            .meta({
              description:
                'The SIP Call-ID of an external call. Present only for calls that went through SIP.',
            })
            .exactOptional(),
          _updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      startDate: z.iso.datetime({ offset: true }),
      endDate: z.iso.datetime({ offset: true }),
    }),
  )
  .output(
    z.strictObject({
      auditions: z
        .array(
          z.strictObject({
            _id: z.string(),
            _updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
            ts: z.iso.datetime({ offset: true }),
            results: z.number(),
            u: z.strictObject({
              _id: z.string(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
              avatarETag: z.string().exactOptional(),
            }),
            fields: z.strictObject({
              type: z.string(),
              msg: z.string().nullable().exactOptional(),
              startDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              rids: z.array(z.string()).nullable().exactOptional(),
              room: z.string().nullable().exactOptional(),
              users: z.array(z.string()).nullable().exactOptional(),
              visitor: z.string().nullable().exactOptional(),
              agent: z.string().nullable().exactOptional(),
              filters: z.string().nullable().exactOptional(),
            }),
          }),
        )
        .meta({ description: 'The audit log entries recorded in the requested period.' }),
      success: z.boolean(),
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
    z.strictObject({
      rid: z
        .string()
        .meta({ description: 'The ID of the room to search in. Optional.', examples: ['GENERAL'] })
        .exactOptional(),
      startDate: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The beginning of the period to search, as an ISO date string.',
          examples: ['2026-08-01T00:00:00.000Z'],
        }),
      endDate: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The end of the period to search, as an ISO date string.',
          examples: ['2026-08-20T23:59:59.999Z'],
        }),
      users: z
        .array(z.string())
        .meta({
          description: 'The usernames whose messages are audited.',
          examples: [['dana.reyes']],
        }),
      msg: z
        .string()
        .nullable()
        .meta({
          description: 'The text to search for in the messages.',
          examples: ['incident report'],
        }),
      type: z
        .string()
        .meta({
          description:
            'The audit target. Use `u` for users, `d` for a direct message, or `l` for Omnichannel rooms. When `rid` is provided, the room ID determines the target.',
          examples: ['u'],
        }),
      visitor: z
        .string()
        .nullable()
        .meta({
          description: 'The ID of the Omnichannel visitor to audit.',
          examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
        })
        .exactOptional(),
      agent: z
        .string()
        .nullable()
        .meta({
          description: 'The ID of the Omnichannel agent to audit.',
          examples: ['rbAXPnMktTFbNpwtJ'],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      messages: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The messages matching the audit search.' }),
      success: z.boolean(),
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
    z.strictObject({
      startDate: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The beginning of the period to search, as an ISO date string.',
          examples: ['2026-08-01T00:00:00.000Z'],
        }),
      endDate: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The end of the period to search, as an ISO date string.',
          examples: ['2026-08-20T23:59:59.999Z'],
        }),
      users: z
        .array(z.string())
        .meta({
          description: 'The usernames associated with the audit search.',
          examples: [['dana.reyes']],
        }),
      msg: z
        .string()
        .nullable()
        .meta({ description: 'The text to search for in the messages.', examples: ['refund'] }),
      type: z
        .string()
        .meta({ description: 'The audit type recorded in the audit log.', examples: ['u'] }),
      visitor: z
        .string()
        .nullable()
        .meta({
          description: 'The ID of the Omnichannel visitor to audit.',
          examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
        })
        .exactOptional(),
      agent: z
        .string()
        .nullable()
        .meta({
          description: 'The ID of the Omnichannel agent to audit.',
          examples: ['rbAXPnMktTFbNpwtJ'],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      messages: z
        .array(
          z.object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The Omnichannel messages matching the audit search.' }),
      success: z.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
