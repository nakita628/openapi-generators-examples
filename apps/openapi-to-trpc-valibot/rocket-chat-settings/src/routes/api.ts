import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1SettingsPublic: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          _id: v.string(),
          sort: v.string(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SettingsOauth: t.procedure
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
                    provider: v.pipe(
                      v.string(),
                      v.description('The configured SAML provider name.'),
                    ),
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
              signatureValidationType: v.picklist([
                'All',
                'Response',
                'Assertion',
                'Either',
                'None',
              ]),
              validateLogoutRequestSignature: v.boolean(),
              validateLogoutResponseSignature: v.boolean(),
              userDataFieldMap: v.pipe(
                v.string(),
                v.description(
                  'A JSON string that maps SAML user fields to Rocket.Chat user fields.',
                ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Settings: t.procedure
    .input(
      v.partial(
        v.object({
          includeDefaults: v.boolean(),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Settings: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SettingsAddCustomOAuth: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SettingsRemoveCustomOAuth: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SettingsRefreshOAuthServices: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SettingsId: t.procedure
    .input(v.object({ _id: v.string() }))
    .output(v.partial(v.object({ _id: v.string(), value: v.boolean(), success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SettingsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SetupWizardParameters: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServiceConfigurations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CloudConnectWorkspace: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CloudManualRegister: t.procedure
    .input(
      v.object({
        cloudBlob: v.pipe(v.string(), v.description('Enter the workspace deployment ID.')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CloudRegistrationStatus: t.procedure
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
              workspaceId: v.pipe(
                v.string(),
                v.description("The workspace's Rocket.Chat Cloud ID."),
              ),
              uniqueId: v.pipe(
                v.string(),
                v.description("The workspace's unique installation ID."),
              ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CloudWorkspaceRegisterData: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DnsResolveTxt: t.procedure
    .input(v.object({ url: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DnsResolveSrv: t.procedure
    .input(v.object({ url: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1E2eFetchMyKeys: t.procedure
    .output(
      v.partial(
        v.object({ public_key: v.string(), private_key: v.string(), success: v.boolean() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1E2eGetUsersOfRoomWithoutKey: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eSetRoomKeyID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eSetUserPublicAndPrivateKeys: t.procedure
    .input(
      v.object({
        public_key: v.pipe(v.string(), v.description('Enter a unique string as your public key.')),
        private_key: v.pipe(
          v.string(),
          v.description('Enter a unique string as your private key.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eUpdateGroupKey: t.procedure
    .input(
      v.object({
        uid: v.pipe(v.string(), v.description('The user ID whose key you want to update.')),
        rid: v.pipe(v.string(), v.description('The room ID.')),
        key: v.pipe(v.string(), v.description('The updated key.')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eRequestSubscriptionKeys: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eAcceptSuggestedGroupKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eRejectSuggestedGroupKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1E2eFetchUsersWaitingForGroupKey: t.procedure
    .input(v.object({ roomIds: v.array(v.string()) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eProvideUsersSuggestedGroupKeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eResetRoomKey: t.procedure
    .input(
      v.object({
        rid: v.pipe(
          v.string(),
          v.description('The room ID.'),
          v.metadata({ examples: ['wCiXndNp5NqNY3uCc'] }),
        ),
        e2eKey: v.pipe(
          v.string(),
          v.description(
            "The new room key, encrypted with the authenticated user's E2E public key.",
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UploadImportFile: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadPublicImportFile: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StartImport: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GetImportFileData: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GetImportProgress: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GetLatestImportOperations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadPendingFiles: t.procedure
    .output(v.partial(v.object({ success: v.boolean(), count: v.pipe(v.number(), v.integer()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadPendingAvatars: t.procedure
    .output(v.partial(v.object({ success: v.boolean(), count: v.pipe(v.number(), v.integer()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GetCurrentImportOperation: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ImportersList: t.procedure
    .output(v.array(v.partial(v.object({ key: v.string(), name: v.string() }))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportNew: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportAddUsers: t.procedure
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
                v.pipe(
                  v.boolean(),
                  v.description('Was the user deleted from the previous system?'),
                ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportRun: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ImportStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportClear: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstancesGet: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ModerationReportsByUsers: t.procedure
    .input(
      v.partial(
        v.object({
          oldest: v.string(),
          latest: v.string(),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.any(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ModerationUserReportedMessages: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer())),
        count: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ModerationReports: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer())),
        count: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ModerationReportInfo: t.procedure
    .input(v.object({ reportId: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ModerationDismissReports: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ModerationUserDeleteReportedMessages: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ModerationDismissUserReports: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ModerationUserReportsByUserId: t.procedure
    .input(
      v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['Ahgf5k9Ca4YEdMjwX'] })) }),
    )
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ModerationUserReports: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SessionsList: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.any(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SessionsListAll: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.any(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SessionsInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SessionsInfoAdmin: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SessionsLogoutMe: t.procedure
    .input(v.object({ sessionId: v.pipe(v.string(), v.description('The session ID.')) }))
    .output(v.partial(v.object({ sessionId: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SessionsLogout: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PwGetPolicy: t.procedure.output(v.partial(v.object({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideoConferenceCapabilities: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoConferenceList: t.procedure
    .input(
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['674eca3e43725ce31dd9a2e8'] })),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        count: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoConferenceInfo: t.procedure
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
                  v.description(
                    'When the member last left the call. Cleared if the member rejoins.',
                  ),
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
          createdBy: v.partial(
            v.object({ _id: v.string(), name: v.string(), username: v.string() }),
          ),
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
                  v.description(
                    'The user IDs of conference members who cannot read the call chat.',
                  ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoConferenceProviders: t.procedure
    .output(
      v.partial(
        v.object({
          data: v.array(v.partial(v.object({ key: v.string(), label: v.string() }))),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceStart: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceJoin: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceCancel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceDecline: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceLeave: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceHeartbeat: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceRing: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceAddParticipants: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceRename: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceShareChat: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoConferenceJoinable: t.procedure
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
                    v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediaCallsState: t.procedure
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
                        displayName: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Funke Olasupo'] }),
                        ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediaCallsInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuditAuditions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AuditMessages: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AuditOmnichannelMessages: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
