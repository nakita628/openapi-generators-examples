import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1SettingsPublic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          _id: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.String])),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SettingsOauth: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            services: Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                clientId: Schema.optionalKey(Schema.String),
                buttonLabelText: Schema.optionalKey(Schema.String),
                buttonColor: Schema.optionalKey(Schema.String),
                buttonLabelColor: Schema.optionalKey(Schema.String),
                custom: Schema.optionalKey(Schema.Boolean),
                service: Schema.optionalKey(Schema.String),
                serverURL: Schema.optionalKey(Schema.String),
                tokenPath: Schema.optionalKey(Schema.String),
                identityPath: Schema.optionalKey(Schema.String),
                authorizePath: Schema.optionalKey(Schema.String),
                scope: Schema.optionalKey(Schema.String),
                loginStyle: Schema.optionalKey(Schema.String),
                tokenSentVia: Schema.optionalKey(Schema.String),
                identityTokenSentVia: Schema.optionalKey(Schema.String),
                usernameField: Schema.optionalKey(Schema.String),
                mergeUsers: Schema.optionalKey(Schema.Boolean),
                hideButtonOnMobile: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "Whether mobile clients should hide the service's login button. For SAML, this is always `true`.",
                  }),
                ),
                clientConfig: Schema.optionalKey(
                  Schema.Struct({
                    provider: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The configured SAML provider name.' }),
                    ),
                  }).annotate({ description: 'Client configuration for the login service.' }),
                ),
                entryPoint: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The URL where Rocket.Chat sends SAML authentication requests.',
                  }),
                ),
                idpSLORedirectURL: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The identity provider URL where Rocket.Chat sends SAML logout requests.',
                  }),
                ),
                usernameNormalize: Schema.optionalKey(Schema.Literals(['None', 'Lowercase'])),
                immutableProperty: Schema.optionalKey(Schema.Literals(['Username', 'EMail'])),
                generateUsername: Schema.optionalKey(Schema.Boolean),
                debug: Schema.optionalKey(Schema.Boolean),
                nameOverwrite: Schema.optionalKey(Schema.Boolean),
                mailOverwrite: Schema.optionalKey(Schema.Boolean),
                issuer: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The SAML service provider issuer.' }),
                ),
                logoutBehaviour: Schema.optionalKey(Schema.Literals(['SAML', 'Local'])),
                defaultUserRole: Schema.optionalKey(Schema.String),
                signatureValidationType: Schema.optionalKey(
                  Schema.Literals(['All', 'Response', 'Assertion', 'Either', 'None']),
                ),
                validateLogoutRequestSignature: Schema.optionalKey(Schema.Boolean),
                validateLogoutResponseSignature: Schema.optionalKey(Schema.Boolean),
                userDataFieldMap: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A JSON string that maps SAML user fields to Rocket.Chat user fields.',
                  }),
                ),
                allowedClockDrift: Schema.optionalKey(Schema.Number),
                channelsAttributeUpdate: Schema.optionalKey(Schema.Boolean),
                includePrivateChannelsInUpdate: Schema.optionalKey(Schema.Boolean),
                customAuthnContext: Schema.optionalKey(Schema.String),
                authnContextComparison: Schema.optionalKey(
                  Schema.Literals(['better', 'exact', 'maximum', 'minimum']),
                ),
                identifierFormat: Schema.optionalKey(Schema.String),
                nameIDPolicyTemplate: Schema.optionalKey(Schema.String),
                authnContextTemplate: Schema.optionalKey(Schema.String),
                authRequestTemplate: Schema.optionalKey(Schema.String),
                logoutResponseTemplate: Schema.optionalKey(Schema.String),
                logoutRequestTemplate: Schema.optionalKey(Schema.String),
                metadataCertificateTemplate: Schema.optionalKey(Schema.String),
                metadataTemplate: Schema.optionalKey(Schema.String),
              }),
            ),
            success: Schema.Literal(true),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['services', 'success'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Settings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDefaults: Schema.optionalKey(Schema.Boolean),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.String])),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Settings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settings: Schema.Array(
            Schema.Struct({
              _id: Schema.String.annotate({ description: 'The unique ID of the setting.' }),
              value: Schema.Unknown.annotate({
                description:
                  'The value to set for the setting. The accepted type depends on the setting.',
              }),
            }),
          )
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The list of settings to update.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SettingsAddCustomOAuth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the custom OAuth method that you want to add.',
            jsonSchemaExamples: ['MyCustomOAuth'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SettingsRemoveCustomOAuth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.annotate({
              description: 'The name of the custom OAuth service that you want to remove.',
              jsonSchemaExamples: ['myProvider'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SettingsRefreshOAuthServices: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SettingsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SettingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.String,
          value: Schema.String.annotate({
            description: 'The value to update the setting.',
            jsonSchemaExamples: ['My Workspace'],
          }),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The color code to update the setting.',
              jsonSchemaExamples: ['#04436A'],
            }),
          ),
          editor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The editor key, with color value. Required, if color was set.',
              jsonSchemaExamples: ['color'],
            }),
          ),
          execute: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'To trigger a action-button.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SetupWizardParameters: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.Unknown),
                values: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      key: Schema.optionalKey(Schema.String),
                      i18nLabel: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                wizard: Schema.optionalKey(
                  Schema.Struct({
                    step: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              }),
            ).annotate({ description: 'The settings shown in the setup wizard.' }),
          ),
          serverAlreadyRegistered: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the workspace is already registered with Rocket.Chat Cloud.',
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServiceConfigurations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configurations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                service: Schema.optionalKey(Schema.String),
                clientId: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CloudConnectWorkspace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description: 'The registration token from your Rocket.Chat Cloud account.',
            jsonSchemaExamples: ['5f03461b-9073-41e5-986d-e70f4d6ecbd1'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CloudManualRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloudBlob: Schema.String.annotate({ description: 'Enter the workspace deployment ID.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CloudRegistrationStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrationStatus: Schema.optionalKey(
            Schema.Struct({
              workspaceRegistered: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the workspace has an active Cloud Client ID and Secret configured.',
                }),
              ),
              workspaceId: Schema.optionalKey(
                Schema.String.annotate({ description: "The workspace's Rocket.Chat Cloud ID." }),
              ),
              uniqueId: Schema.optionalKey(
                Schema.String.annotate({ description: "The workspace's unique installation ID." }),
              ),
              token: Schema.optionalKey(Schema.String),
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The registered organization email on Rocket.Chat Cloud.',
                }),
              ),
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CloudWorkspaceRegisterData: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registerData: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The base64-encoded workspace registration payload.',
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DnsResolveTxt: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DnsResolveSrv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1E2eFetchMyKeys: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          public_key: Schema.optionalKey(Schema.String),
          private_key: Schema.optionalKey(Schema.String),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1E2eGetUsersOfRoomWithoutKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                e2e: Schema.optionalKey(
                  Schema.Struct({ public_key: Schema.optionalKey(Schema.String) }),
                ),
              }),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eSetRoomKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({ description: 'The room ID.' }),
          keyID: Schema.String.annotate({
            description: 'The key that you want to set for the room. Enter a unique string.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eSetUserPublicAndPrivateKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          public_key: Schema.String.annotate({
            description: 'Enter a unique string as your public key.',
          }),
          private_key: Schema.String.annotate({
            description: 'Enter a unique string as your private key.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eUpdateGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String.annotate({ description: 'The user ID whose key you want to update.' }),
          rid: Schema.String.annotate({ description: 'The room ID.' }),
          key: Schema.String.annotate({ description: 'The updated key.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eRequestSubscriptionKeys: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eAcceptSuggestedGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({
            description: 'The room ID.',
            jsonSchemaExamples: ['wCiXndNp5NqNY3uCc'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eRejectSuggestedGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({
            description: 'The room ID.',
            jsonSchemaExamples: ['wCiXndNp5NqNY3uCc'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1E2eFetchUsersWaitingForGroupKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ roomIds: Schema.Array(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usersWaitingForE2EKeys: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Array(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  public_key: Schema.optionalKey(Schema.String),
                }),
              ),
            ).annotate({
              description:
                "An object keyed by room ID. Each value lists the users waiting for that room's key.",
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eProvideUsersSuggestedGroupKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usersSuggestedGroupKeys: Schema.Record(
            Schema.String,
            Schema.Array(
              Schema.Struct({
                _id: Schema.String.annotate({
                  description: 'The ID of the user to suggest the key to.',
                  jsonSchemaExamples: ['XycfA5CetCPuEjqxw'],
                }),
                key: Schema.String.annotate({
                  description: "The room key, encrypted with the user's E2E public key.",
                  jsonSchemaExamples: ['8ee4c64e1012bm9lbmNyeXB0ZWQta2V5'],
                }),
                oldKeys: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      e2eKeyId: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The ID of the previous room key.',
                          jsonSchemaExamples: ['3f2a9c1b7d4e'],
                        }),
                      ),
                      ts: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The date and time the key was replaced, as an ISO 8601 string.',
                          jsonSchemaExamples: ['2026-01-15T10:30:00.000Z'],
                        }),
                      ),
                      E2EKey: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The previous room key, encrypted with the user's E2E public key.",
                          jsonSchemaExamples: ['3f2a9c1b7d4eb2xkLWVuY3J5cHRlZC1rZXk'],
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      "Optional. The room's previous keys, encrypted for the user, so the user can read older messages.",
                  }),
                ),
              }),
            ),
          ).annotate({
            description:
              'An object keyed by room ID. Each value is an array of the users to suggest a key to in that room.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1E2eResetRoomKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({
            description: 'The room ID.',
            jsonSchemaExamples: ['wCiXndNp5NqNY3uCc'],
          }),
          e2eKey: Schema.String.annotate({
            description:
              "The new room key, encrypted with the authenticated user's E2E public key.",
            jsonSchemaExamples: ['9b7c2e4f1a6dbmV3LWVuY3J5cHRlZC1rZXk'],
          }),
          e2eKeyId: Schema.String.annotate({
            description: 'The ID of the new room key.',
            jsonSchemaExamples: ['9b7c2e4f1a6d'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UploadImportFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          binaryContent: Schema.String.annotate({ description: 'The uploaded file.' }),
          importerKey: Schema.String.annotate({
            description:
              'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
          }),
          fileName: Schema.String.annotate({ description: 'The name of the file to be imported.' }),
          contentType: Schema.String.annotate({
            description:
              'The imported file [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types).',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadPublicImportFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fileUrl: Schema.String.annotate({
            description: 'The url of the file. It must start with `http` or `https`.',
          }),
          importerKey: Schema.String.annotate({
            description:
              'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StartImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          input: Schema.Struct({
            users: Schema.Struct({
              all: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Set to `true` to import all users.' }),
              ),
              list: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'When `all` is false, list the record IDs of users to be imported.',
                }),
              ),
            }).annotate({
              description:
                'An object of the users to be imported. If `all` is true, `list` is ignored.',
            }),
            channels: Schema.Struct({
              all: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Set to `true` to import all channels.' }),
              ),
              list: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'When `all` is false, list the record IDs of channels to be imported.',
                }),
              ),
            }).annotate({
              description:
                'An object of the channels to import. If `all` is true, `list` is ignored.',
            }),
          }).annotate({
            description: 'The input object contains two arrays: `users` and `channels`.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GetImportFileData: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          users: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          message_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GetImportProgress: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          step: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(
            Schema.Struct({
              completed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GetLatestImportOperations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            importerKey: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            status: Schema.optionalKey(Schema.String),
            valid: Schema.optionalKey(Schema.Boolean),
            user: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadPendingFiles: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadPendingAvatars: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GetCurrentImportOperation: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean),
          operation: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              type: Schema.optionalKey(Schema.String),
              importerKey: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              status: Schema.optionalKey(Schema.String),
              valid: Schema.optionalKey(Schema.Boolean),
              user: Schema.optionalKey(Schema.String),
              _updatedAt: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ImportersList: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            key: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportNew: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          operation: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              type: Schema.optionalKey(Schema.String),
              importerKey: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              status: Schema.optionalKey(Schema.String),
              valid: Schema.optionalKey(Schema.Boolean),
              user: Schema.optionalKey(Schema.String),
              _updatedAt: Schema.optionalKey(Schema.String),
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportAddUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                username: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The user name.' }),
                ),
                emails: Schema.Array(Schema.String).annotate({
                  description: 'The user email addresses.',
                }),
                importIds: Schema.Array(Schema.String).annotate({
                  description: 'A list of IDs that can identify the user.',
                }),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: "The user's display name." }),
                ),
                password: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A password to assign to this user.' }),
                ),
                utcOffset: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: "The user's timezone, in number of hours relative to UTC.",
                  }),
                ),
                roles: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'A list of roles to assign to the user',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The user type, must be either "user" or "bot".',
                  }),
                ),
                bio: Schema.optionalKey(
                  Schema.String.annotate({ description: "The user's profile bio." }),
                ),
                deleted: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Was the user deleted from the previous system?',
                  }),
                ),
                avatarUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "A URL pointing to the user's avatar picture.",
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportRun: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ImportStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.String),
          operation: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              type: Schema.optionalKey(Schema.String),
              importerKey: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              status: Schema.optionalKey(Schema.String),
              valid: Schema.optionalKey(Schema.Boolean),
              user: Schema.optionalKey(Schema.String),
              _updatedAt: Schema.optionalKey(Schema.String),
              count: Schema.optionalKey(
                Schema.Struct({
                  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportClear: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstancesGet: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instances: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(Schema.String),
                currentStatus: Schema.optionalKey(
                  Schema.Struct({
                    connected: Schema.optionalKey(Schema.Boolean),
                    lastHeartbeatTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    local: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                instanceRecord: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    _createdAt: Schema.optionalKey(Schema.String),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    extraInformation: Schema.optionalKey(
                      Schema.Struct({
                        host: Schema.optionalKey(Schema.String),
                        port: Schema.optionalKey(Schema.String),
                        tcpPort: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        os: Schema.optionalKey(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            platform: Schema.optionalKey(Schema.String),
                            arch: Schema.optionalKey(Schema.String),
                            release: Schema.optionalKey(Schema.String),
                            uptime: Schema.optionalKey(Schema.Number),
                            loadavg: Schema.optionalKey(Schema.Array(Schema.Number)),
                            totalmem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            freemem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            cpus: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                        ),
                        nodeVersion: Schema.optionalKey(Schema.String),
                        conns: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    name: Schema.optionalKey(Schema.String),
                    pid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
                broadcastAuth: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ModerationReportsByUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oldest: Schema.optionalKey(Schema.String),
          latest: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reports: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                rooms: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      _id: Schema.optionalKey(Schema.String),
                      t: Schema.optionalKey(Schema.String),
                      federated: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                ),
                count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                message: Schema.optionalKey(Schema.String),
                msgId: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                userId: Schema.optionalKey(Schema.String),
                isUserDeleted: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ModerationUserReportedMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Unknown),
          userId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    rid: Schema.optionalKey(Schema.String),
                    msg: Schema.optionalKey(Schema.String),
                    ts: Schema.optionalKey(Schema.String),
                    u: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    md: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                type: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
                room: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    t: Schema.optionalKey(Schema.String),
                  }),
                ),
                ts: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ModerationReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Unknown),
          msgId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reports: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                reportedBy: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    createdAt: Schema.optionalKey(Schema.String),
                  }),
                ),
                room: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    t: Schema.optionalKey(Schema.String),
                  }),
                ),
                ts: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ModerationReportInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ reportId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ModerationDismissReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the user whose reports to dismiss. This parameter is required if `msgId` is not provided.',
              jsonSchemaExamples: ['BsNr28znDkG8aeo7W'],
            }),
          ),
          msgId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the message which reports to dismiss. This parameter is required if `userId` is not provided.',
              jsonSchemaExamples: ['7aDSXtjMA3KPWxdt2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ModerationUserDeleteReportedMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description: 'The ID of the user whose reports to dismiss.',
            jsonSchemaExamples: ['BsNr28znDkG8aeo7W'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ModerationDismissUserReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              'Enter the user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
            jsonSchemaExamples: ['qHWhoJwwgk4bwcoNq'],
          }),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Enter a reason for dismissing the reported user.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ModerationUserReportsByUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: ['Ahgf5k9Ca4YEdMjwX'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              createdAt: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              emails: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    address: Schema.optionalKey(Schema.String),
                    verified: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              roles: Schema.optionalKey(Schema.Array(Schema.String)),
              active: Schema.optionalKey(Schema.Boolean),
              name: Schema.optionalKey(Schema.String),
              avatarETag: Schema.optionalKey(Schema.String),
            }),
          ),
          reports: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                reportedBy: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    createdAt: Schema.optionalKey(Schema.String),
                  }),
                ),
                reportedUser: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    createdAt: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    emails: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          address: Schema.optionalKey(Schema.String),
                          verified: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                    ),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                ts: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ModerationUserReports: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reports: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reportedUser: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    createdAt: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    emails: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          address: Schema.optionalKey(Schema.String),
                          verified: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                    ),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                ts: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SessionsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                sessionId: Schema.optionalKey(Schema.String),
                userId: Schema.optionalKey(Schema.String),
                device: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    longVersion: Schema.optionalKey(Schema.String),
                    os: Schema.optionalKey(
                      Schema.Struct({
                        name: Schema.optionalKey(Schema.String),
                        version: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    version: Schema.optionalKey(Schema.String),
                  }),
                ),
                host: Schema.optionalKey(Schema.String),
                ip: Schema.optionalKey(Schema.String),
                loginAt: Schema.optionalKey(Schema.String),
                _id: Schema.optionalKey(Schema.String),
                current: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the session belongs to the device making the request.',
                  }),
                ),
              }),
            ),
          ),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SessionsListAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                sessionId: Schema.optionalKey(Schema.String),
                userId: Schema.optionalKey(Schema.String),
                device: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    longVersion: Schema.optionalKey(Schema.String),
                    os: Schema.optionalKey(
                      Schema.Struct({
                        name: Schema.optionalKey(Schema.String),
                        version: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    version: Schema.optionalKey(Schema.String),
                  }),
                ),
                host: Schema.optionalKey(Schema.String),
                ip: Schema.optionalKey(Schema.String),
                loginAt: Schema.optionalKey(Schema.String),
                _user: Schema.optionalKey(
                  Schema.Struct({
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                _id: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SessionsInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          sessionId: Schema.optionalKey(Schema.String),
          instanceId: Schema.optionalKey(Schema.String),
          loginToken: Schema.optionalKey(Schema.String),
          ip: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              longVersion: Schema.optionalKey(Schema.String),
              os: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(Schema.String),
                  version: Schema.optionalKey(Schema.String),
                }),
              ),
              version: Schema.optionalKey(Schema.String),
            }),
          ),
          userId: Schema.optionalKey(Schema.String),
          roles: Schema.optionalKey(Schema.Array(Schema.String)),
          mostImportantRole: Schema.optionalKey(Schema.String),
          loginAt: Schema.optionalKey(Schema.String),
          day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          searchTerm: Schema.optionalKey(Schema.String),
          createdAt: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          closedAt: Schema.optionalKey(Schema.String),
          lastActivityAt: Schema.optionalKey(Schema.String),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SessionsInfoAdmin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              longVersion: Schema.optionalKey(Schema.String),
              os: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(Schema.String),
                  version: Schema.optionalKey(Schema.String),
                }),
              ),
              version: Schema.optionalKey(Schema.String),
            }),
          ),
          host: Schema.optionalKey(Schema.String),
          ip: Schema.optionalKey(Schema.String),
          loginAt: Schema.optionalKey(Schema.String),
          _user: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          _id: Schema.optionalKey(Schema.String),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SessionsLogoutMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String.annotate({ description: 'The session ID.' }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(Schema.String),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SessionsLogout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({
            description: 'The session ID.',
            jsonSchemaExamples: ['tTouumJMrHMjnedWf'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(Schema.String),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PwGetPolicy: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoConferenceCapabilities: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerName: Schema.optionalKey(Schema.String),
          capabilities: Schema.optionalKey(
            Schema.Struct({
              mic: Schema.optionalKey(Schema.Boolean),
              cam: Schema.optionalKey(Schema.Boolean),
              title: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoConferenceList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ jsonSchemaExamples: ['674eca3e43725ce31dd9a2e8'] }),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
                users: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      _id: Schema.optionalKey(Schema.String),
                      username: Schema.optionalKey(Schema.String),
                      name: Schema.optionalKey(Schema.String),
                      avatarETag: Schema.optionalKey(Schema.String),
                      ts: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                messages: Schema.optionalKey(
                  Schema.Struct({ started: Schema.optionalKey(Schema.String) }),
                ),
                status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                anonymousUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                createdAt: Schema.optionalKey(Schema.String),
                providerName: Schema.optionalKey(Schema.String),
                ringing: Schema.optionalKey(Schema.Boolean),
                title: Schema.optionalKey(Schema.String),
                rid: Schema.optionalKey(Schema.String),
                createdBy: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                  }),
                ),
                _updatedAt: Schema.optionalKey(Schema.String),
                url: Schema.optionalKey(Schema.String),
                endedAt: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoConferenceInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callId: Schema.String.annotate({ jsonSchemaExamples: ['697866d5c8b053302078137a'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                avatarETag: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'When the user became a member of the conference.',
                  }),
                ),
                joined: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Whether the member joined the call.' }),
                ),
                joinedAt: Schema.optionalKey(Schema.String),
                declined: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the member declined the call. A member can decline and join later.',
                  }),
                ),
                declinedAt: Schema.optionalKey(Schema.String),
                leftAt: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'When the member last left the call. Cleared if the member rejoins.',
                  }),
                ),
                leftReason: Schema.optionalKey(
                  Schema.Literals(['reported', 'timeout']).annotate({
                    description:
                      "How the departure was recorded. `reported` means the member's client reported it; `timeout` means the member's presence heartbeat stopped.",
                  }),
                ),
                lastSeenAt: Schema.optionalKey(Schema.String),
                ringingAt: Schema.optionalKey(
                  Schema.String.annotate({ description: 'When the member was last rung.' }),
                ),
              }),
            ),
          ),
          messages: Schema.optionalKey(
            Schema.Struct({ started: Schema.optionalKey(Schema.String) }),
          ),
          status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          anonymousUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          createdAt: Schema.optionalKey(Schema.String),
          providerName: Schema.optionalKey(Schema.String),
          ringing: Schema.optionalKey(Schema.Boolean),
          title: Schema.optionalKey(Schema.String),
          rid: Schema.optionalKey(Schema.String),
          createdBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          _updatedAt: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
          capabilities: Schema.optionalKey(
            Schema.Struct({
              mic: Schema.optionalKey(Schema.Boolean),
              cam: Schema.optionalKey(Schema.Boolean),
              title: Schema.optionalKey(Schema.Boolean),
              persistentChat: Schema.optionalKey(Schema.Boolean),
              embedded: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the provider renders the call embedded in Rocket.Chat instead of opening an external URL.',
                }),
              ),
            }),
          ),
          chatAccess: Schema.optionalKey(
            Schema.Struct({
              rid: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The ID of the room that holds the call chat, either the conference's room or its discussion.",
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The display name of that room.' }),
              ),
              type: Schema.optionalKey(Schema.String.annotate({ description: 'The room type.' })),
              membersWithoutAccess: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The user IDs of conference members who cannot read the call chat.',
                }),
              ),
              canInvite: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the room can take new members. When `false`, use the `discussion` mode of `video-conference.share-chat`.',
                }),
              ),
            }).annotate({
              description: 'Where the call chat is and which conference members cannot read it.',
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoConferenceProviders: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(Schema.String),
                label: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({
            description: 'Enter the room ID where you want to start the video call.',
            jsonSchemaExamples: ['674eca3e43725ce31dd9a2e8'],
          }),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Enter a title for the video call.' }),
          ),
          allowRinging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to enable ringing for direct calls (requires `videoconf-ring-users` permission; by default admin, users, moderators, and owners have this permission).',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String),
              callId: Schema.optionalKey(Schema.String),
              rid: Schema.optionalKey(Schema.String),
              providerName: Schema.optionalKey(Schema.String),
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceJoin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callId: Schema.String.annotate({
            description: 'Enter the video conference call ID that you want to join.',
            jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
          }),
          state: Schema.optionalKey(
            Schema.Struct({
              mic: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the microphone starts muted or unmuted.',
                }),
              ),
              cam: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the camera starts enabled or disabled.',
                }),
              ),
            }).annotate({ description: 'Object containing initial device states.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL to open the call. Empty for providers that render the call embedded in Rocket.Chat.',
            }),
          ),
          providerName: Schema.optionalKey(Schema.String),
          callId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The video conference call ID.' }),
          ),
          rid: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the room the call belongs to.' }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callId: Schema.String.annotate({
            description: 'Enter the call ID that you want to cancel.',
            jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceDecline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['callId'].includes(key))),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceLeave: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['callId'].includes(key))),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceHeartbeat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['callId'].includes(key))),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceRing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
            userId: Schema.String.annotate({
              description: 'The user ID (not the username) of the conference member to ring.',
              jsonSchemaExamples: ['kP3wQz8LmNvT5rXyB'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['callId', 'userId'].includes(key)),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rang: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the member was rung.' }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceAddParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
            users: Schema.Array(Schema.String)
              .check(Schema.isMinLength(1), Schema.isMaxLength(10))
              .annotate({
                description:
                  'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
                jsonSchemaExamples: [['sam.okafor', 'lee.chen']],
              }),
            ring: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
              description:
                'Whether to ring the people being added. Defaults to `false`. Ringing also requires the `videoconf-ring-users` permission; without it, the users are added without being rung.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['callId', 'users', 'ring'].includes(key)),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          added: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user IDs of the members that were added.',
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceRename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
            title: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description: 'The new conference title. Leading and trailing spaces are removed.',
              jsonSchemaExamples: ['Sprint planning'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['callId', 'title'].includes(key)),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceShareChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            callId: Schema.String.annotate({
              description: 'The video conference call ID.',
              jsonSchemaExamples: ['697887e3c8b0533020781a4a'],
            }),
            mode: Schema.Literals(['invite', 'discussion']).annotate({
              description:
                'How to give members access to the call chat:\n* `invite`: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.\n* `discussion`: Move the chat to a new discussion that includes the conference members. Requires discussions to be enabled and the `start-discussion` or `start-discussion-other-user` permission.',
              jsonSchemaExamples: ['discussion'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['callId', 'mode'].includes(key)),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the room that holds the call chat.' }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoConferenceJoinable: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calls: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                callId: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The conference title, or the room name if the conference has no title.',
                  }),
                ),
                createdAt: Schema.optionalKey(Schema.String),
                usersCount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The number of people in the call now.',
                  }),
                ),
                participants: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      _id: Schema.optionalKey(Schema.String),
                      username: Schema.optionalKey(Schema.String),
                      name: Schema.optionalKey(Schema.String),
                    }),
                  ).annotate({
                    description:
                      'Some of the people in the call. The list is capped by the server; use `usersCount` for the total.',
                  }),
                ),
                joined: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Whether you are in the call.' }),
                ),
                declined: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Whether you declined the call.' }),
                ),
                ringingAt: Schema.optionalKey(
                  Schema.String.annotate({ description: 'When you were last rung for this call.' }),
                ),
              }),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediaCallsState: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calls: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(
                  Schema.String.check(Schema.isUUID()).annotate({
                    description: 'Unique identifier of the call.',
                    jsonSchemaExamples: ['9f44ec94-2046-4fac-976b-fa8b0e022b08'],
                  }),
                ),
                service: Schema.optionalKey(
                  Schema.Literal('webrtc').annotate({
                    description: 'Underlying media service powering the call.',
                    jsonSchemaExamples: ['webrtc'],
                  }),
                ),
                kind: Schema.optionalKey(
                  Schema.Literal('direct').annotate({
                    description: 'Call topology.',
                    jsonSchemaExamples: ['direct'],
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.Literals(['ringing', 'active']).annotate({
                    description:
                      'Current lifecycle state of the call.\n- `ringing` : invitation sent, callee has not yet answered.\n- `active` : call accepted and media is flowing.\n',
                    jsonSchemaExamples: ['ringing'],
                  }),
                ),
                createdBy: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['user'] }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Rocket.Chat user id.',
                        jsonSchemaExamples: ['aEGCdnFoBFCFNdiyX'],
                      }),
                    ),
                    contractId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          'Device/session contract id registered with the media-call service.',
                        jsonSchemaExamples: ['7b96e74d-1e01-412a-8bcb-145db1bc9ac4'],
                      }),
                    ),
                  }).annotate({ description: 'The actor who created the call.' }),
                ),
                createdAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'When the call record was created on the server.',
                    jsonSchemaExamples: ['2026-04-30T13:30:53.165Z'],
                  }),
                ),
                caller: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['user'] }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['aEGCdnFoBFCFNdiyX'] }),
                    ),
                    contractId: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['7b96e74d-1e01-412a-8bcb-145db1bc9ac4'],
                      }),
                    ),
                    displayName: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Funke Olasupo'] }),
                    ),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['funke.olasupo'] }),
                    ),
                  }).annotate({
                    description: 'The party initiating the call. Always carries `contractId`.',
                  }),
                ),
                callee: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['user'] }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['iaZWAXecuCuBx4FnX'] }),
                    ),
                    contractId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Set once the call is accepted.',
                        jsonSchemaExamples: ['7488b84e-e096-46fb-8d62-1e6e3db479c9'],
                      }),
                    ),
                    displayName: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Agent1'] }),
                    ),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['agent1'] }),
                    ),
                  }).annotate({
                    description:
                      'The party being called. `contractId` is omitted while\nthe call is `ringing` (no device has answered yet)\nand populated once accepted.\n',
                  }),
                ),
                expiresAt: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'When the current state will expire if no further activity occurs.',
                    jsonSchemaExamples: ['2026-04-30T13:33:12.993Z'],
                  }),
                ),
                uids: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'User IDs of every participant in the call.',
                    jsonSchemaExamples: [['aEGCdnFoBFCFNdiyX', 'iaZWAXecuCuBx4FnX']],
                  }),
                ),
                ended: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Always `false` for entries returned by this endpoint.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                callerRequestedId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Client-supplied correlation id for the call request.',
                    jsonSchemaExamples: [
                      '7b96e74d-1e01-412a-8bcb-145db1bc9ac4-38b61a15-8c41-4ee4-be75-977c48cd94ea',
                    ],
                  }),
                ),
                features: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Feature flags negotiated for this call.',
                    jsonSchemaExamples: [['audio', 'screen-share', 'transfer', 'hold']],
                  }),
                ),
                _updatedAt: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'When the call record was last updated.',
                    jsonSchemaExamples: ['2026-04-30T13:31:12.993Z'],
                  }),
                ),
                acceptedAt: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Set once the callee accepts. Absent while ringing.',
                    jsonSchemaExamples: ['2026-04-30T13:31:10.070Z'],
                  }),
                ),
                activatedAt: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Set once media becomes active. Absent while ringing.',
                    jsonSchemaExamples: ['2026-04-30T13:31:12.698Z'],
                  }),
                ),
              }),
            ).annotate({
              description: 'All in-flight calls the authenticated user participates in.',
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediaCallsInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ callId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          call: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The media call ID.' }),
              ),
              service: Schema.optionalKey(Schema.Literal('webrtc')),
              kind: Schema.optionalKey(Schema.Literal('direct')),
              state: Schema.optionalKey(
                Schema.Literals(['none', 'ringing', 'accepted', 'active', 'hangup']),
              ),
              createdBy: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: 'The actor who created the call.' }),
              ),
              createdAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              caller: Schema.optionalKey(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  id: Schema.optionalKey(Schema.String),
                  contractId: Schema.optionalKey(Schema.String),
                  displayName: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  sipExtension: Schema.optionalKey(Schema.String),
                }).annotate({
                  description: 'The party that started the call. `type` is `user` or `sip`.',
                }),
              ),
              callee: Schema.optionalKey(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  id: Schema.optionalKey(Schema.String),
                  contractId: Schema.optionalKey(Schema.String),
                  displayName: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  sipExtension: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'The party being called. `type` is `user` or `sip`.' }),
              ),
              ended: Schema.optionalKey(Schema.Boolean),
              endedBy: Schema.optionalKey(Schema.Struct({})),
              endedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              hangupReason: Schema.optionalKey(Schema.String),
              expiresAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              acceptedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              activatedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              uids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The user IDs of the call participants.',
                }),
              ),
              features: Schema.optionalKey(Schema.Array(Schema.String)),
              sipCallId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The SIP Call-ID of an external call. Present only for calls that went through SIP.',
                }),
              ),
              _updatedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuditAuditions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            auditions: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  _id: Schema.String,
                  _updatedAt: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  ts: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  results: Schema.Number,
                  u: Schema.StructWithRest(
                    Schema.Struct({
                      _id: Schema.String,
                      username: Schema.optionalKey(Schema.String),
                      name: Schema.optionalKey(Schema.String),
                      avatarETag: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['_id', 'username', 'name', 'avatarETag'].includes(key),
                      ),
                    ),
                  ),
                  fields: Schema.StructWithRest(
                    Schema.Struct({
                      type: Schema.String,
                      msg: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      startDate: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      ),
                      endDate: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      ),
                      rids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                      room: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      users: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                      visitor: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      agent: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      filters: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'type',
                          'msg',
                          'startDate',
                          'endDate',
                          'rids',
                          'room',
                          'users',
                          'visitor',
                          'agent',
                          'filters',
                        ].includes(key),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['_id', '_updatedAt', 'ts', 'results', 'u', 'fields'].includes(key),
                  ),
                ),
              ),
            ).annotate({ description: 'The audit log entries recorded in the requested period.' }),
            success: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['auditions', 'success'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AuditMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            rid: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the room to search in. Optional.',
                jsonSchemaExamples: ['GENERAL'],
              }),
            ),
            startDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The beginning of the period to search, as an ISO date string.',
              jsonSchemaExamples: ['2026-08-01T00:00:00.000Z'],
            }),
            endDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The end of the period to search, as an ISO date string.',
              jsonSchemaExamples: ['2026-08-20T23:59:59.999Z'],
            }),
            users: Schema.Array(Schema.String).annotate({
              description: 'The usernames whose messages are audited.',
              jsonSchemaExamples: [['dana.reyes']],
            }),
            msg: Schema.NullOr(Schema.String).annotate({
              description: 'The text to search for in the messages.',
              jsonSchemaExamples: ['incident report'],
            }),
            type: Schema.String.annotate({
              description:
                'The audit target. Use `u` for users, `d` for a direct message, or `l` for Omnichannel rooms. When `rid` is provided, the room ID determines the target.',
              jsonSchemaExamples: ['u'],
            }),
            visitor: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The ID of the Omnichannel visitor to audit.',
                jsonSchemaExamples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
              }),
            ),
            agent: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The ID of the Omnichannel agent to audit.',
                jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['rid', 'startDate', 'endDate', 'users', 'msg', 'type', 'visitor', 'agent'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            messages: Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                rid: Schema.optionalKey(Schema.String),
                msg: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
                u: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
              }),
            ).annotate({ description: 'The messages matching the audit search.' }),
            success: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['messages', 'success'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AuditOmnichannelMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            startDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The beginning of the period to search, as an ISO date string.',
              jsonSchemaExamples: ['2026-08-01T00:00:00.000Z'],
            }),
            endDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The end of the period to search, as an ISO date string.',
              jsonSchemaExamples: ['2026-08-20T23:59:59.999Z'],
            }),
            users: Schema.Array(Schema.String).annotate({
              description: 'The usernames associated with the audit search.',
              jsonSchemaExamples: [['dana.reyes']],
            }),
            msg: Schema.NullOr(Schema.String).annotate({
              description: 'The text to search for in the messages.',
              jsonSchemaExamples: ['refund'],
            }),
            type: Schema.String.annotate({
              description: 'The audit type recorded in the audit log.',
              jsonSchemaExamples: ['u'],
            }),
            visitor: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The ID of the Omnichannel visitor to audit.',
                jsonSchemaExamples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
              }),
            ),
            agent: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The ID of the Omnichannel agent to audit.',
                jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['startDate', 'endDate', 'users', 'msg', 'type', 'visitor', 'agent'].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            messages: Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                rid: Schema.optionalKey(Schema.String),
                msg: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
                u: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
              }),
            ).annotate({ description: 'The Omnichannel messages matching the audit search.' }),
            success: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['messages', 'success'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
