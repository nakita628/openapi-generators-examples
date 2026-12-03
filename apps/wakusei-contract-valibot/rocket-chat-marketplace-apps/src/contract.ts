import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postApiAppsPublicAppIdIncoming: oc
    .route({
      method: 'POST',
      path: '/api/apps/public/{app-id}/incoming',
      tags: ['Rasa App'],
      summary: 'Close Chat or Perform Handover',
      description:
        'Close a chat session or perform handover. The appropriate endpoint URL including the `appId` for  closing chat or perfoming handover in your workspace is displayed under **App Info > Details > APIs > POST incoming** section of the Rasa app.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0     | Added       |',
    })
    .input(
      v.object({
        'app-id': v.string(),
        action: v.pipe(
          v.string(),
          v.description('The action can either be `handover` or `close-chat`. '),
        ),
        sessionId: v.pipe(v.string(), v.description('The ID of the Rasa session.')),
        actionData: v.optional(
          v.partial(
            v.object({
              targetDepartment: v.pipe(v.string(), v.description('The targeted department.')),
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ msg: v.string() }))),
  postApiAppsPublicAppIdTemplateMessage: oc
    .route({
      method: 'POST',
      path: '/api/apps/public/{appId}/templateMessage',
      tags: ['WhatsApp'],
      summary: 'Send a WhatsApp Template Message',
      description:
        'Use this endpoint to send WhatsApp template messages directly to specified contacts from your workspace.\n\n1. Click the **Marketplace** icon from the main menu. Select **Explore** from the drop-down menu.\n2. Locate your preferred <a href="https://docs.rocket.chat/docs/whatsapp-apps" target="_blank">WhatsApp App</a>.\n3. Go to *App Info > Details > APIs* and find the `POST templateMessage` section.\n4. Copy the `POST templateMessage` endpoint URL for your WhatsApp app from the provided curl example. This URL includes the required `appId`. Send a template message request using this URL as the endpoint.\n\nBefore sending template messages from Rocket.Chat through any <a href="https://docs.rocket.chat/docs/whatsapp-apps" target="_blank">WhatsApp App</a>, ensure that you have set up the templates in respective WhatsApp provider account. Refer to the official guide for details on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#set-up-template-messages-on-whatsapp" target="_blank">configuring template messages for each WhatsApp app</a>.',
    })
    .input(
      v.object({
        appId: v.string(),
        phoneNumbers: v.pipe(
          v.array(v.string()),
          v.description(
            'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
          ),
        ),
        connectedWhatsAppNo: v.pipe(
          v.string(),
          v.description(
            'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
          ),
        ),
        targetAgent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
            ),
          ),
        ),
        targetDepartment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
            ),
          ),
        ),
        template: v.pipe(
          v.partial(
            v.object({
              namespace: v.string(),
              name: v.string(),
              language: v.partial(v.object({ code: v.string(), policy: v.string() })),
              components: v.array(
                v.partial(
                  v.object({
                    type: v.string(),
                    parameters: v.array(
                      v.partial(v.object({ type: v.string(), text: v.string() })),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description(
            'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiApps: oc
    .route({
      method: 'POST',
      path: '/api/apps',
      tags: ['Manage Apps'],
      summary: 'Install Private Apps',
      description:
        'Install a <a href="https://docs.rocket.chat/docs/rocketchat-marketplace#private-apps" target="_blank">private app</a> via URL. <a href="https://docs.rocket.chat/docs/permissions" target="_blank">Permission</a> required: `Manage Apps`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.1.0     | Added       |',
    })
    .output(
      v.partial(
        v.object({
          app: v.partial(
            v.object({
              id: v.string(),
              version: v.string(),
              requiredApiVersion: v.string(),
              iconFile: v.string(),
              author: v.partial(
                v.object({ name: v.string(), homepage: v.string(), support: v.string() }),
              ),
              name: v.string(),
              nameSlug: v.string(),
              classFile: v.string(),
              description: v.string(),
              implements: v.array(v.object({})),
              iconFileContent: v.string(),
              status: v.string(),
            }),
          ),
          implemented: v.partial(
            v.object({
              IPreMessageSentPrevent: v.boolean(),
              IPreMessageSentExtend: v.boolean(),
              IPreMessageSentModify: v.boolean(),
              IPostMessageSent: v.boolean(),
              IPreMessageDeletePrevent: v.boolean(),
              IPostMessageDeleted: v.boolean(),
              IPreMessageUpdatedPrevent: v.boolean(),
              IPreMessageUpdatedExtend: v.boolean(),
              IPreMessageUpdatedModify: v.boolean(),
              IPostMessageUpdated: v.boolean(),
              IPostMessageReacted: v.boolean(),
              IPostMessageFollowed: v.boolean(),
              IPostMessagePinned: v.boolean(),
              IPostMessageStarred: v.boolean(),
              IPostMessageReported: v.boolean(),
              IPreRoomCreatePrevent: v.boolean(),
              IPreRoomCreateExtend: v.boolean(),
              IPreRoomCreateModify: v.boolean(),
              IPostRoomCreate: v.boolean(),
              IPreRoomDeletePrevent: v.boolean(),
              IPostRoomDeleted: v.boolean(),
              IPreRoomUserJoined: v.boolean(),
              IPostRoomUserJoined: v.boolean(),
              IPreRoomUserLeave: v.boolean(),
              IPostRoomUserLeave: v.boolean(),
              IPostExternalComponentOpened: v.boolean(),
              IPostExternalComponentClosed: v.boolean(),
              IUIKitInteractionHandler: v.boolean(),
              IUIKitLivechatInteractionHandler: v.boolean(),
              IPostLivechatRoomStarted: v.boolean(),
              IPostLivechatRoomClosed: v.boolean(),
              ILivechatRoomClosedHandler: v.boolean(),
              IPostLivechatAgentAssigned: v.boolean(),
              IPostLivechatAgentUnassigned: v.boolean(),
              IPostLivechatRoomTransferred: v.boolean(),
              IPostLivechatGuestSaved: v.boolean(),
              IPostLivechatRoomSaved: v.boolean(),
              IPreFileUpload: v.boolean(),
              IPreEmailSent: v.boolean(),
              IPostUserCreated: v.boolean(),
              IPostUserUpdated: v.boolean(),
              IPostUserDeleted: v.boolean(),
              IPostUserLoggedIn: v.boolean(),
              IPostUserLoggedOut: v.boolean(),
              IPostUserStatusChanged: v.boolean(),
            }),
          ),
          licenseValidation: v.partial(v.object({ errors: v.object({}), warnings: v.object({}) })),
          success: v.boolean(),
        }),
      ),
    ),
  getApiAppsLogs: oc
    .route({
      method: 'GET',
      path: '/api/apps/logs',
      tags: ['Manage Apps'],
      summary: 'Get All Apps Logs',
      description:
        "Use this endpoint to get the list of apps' logs for your workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.7.0             | Added       |",
    })
    .input(
      v.object({
        appId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['4406213d-8624-4355-9641-29e65bf3e3bc'] })),
        ),
        logLevel: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        method: v.optional(v.pipe(v.string(), v.metadata({ examples: ['app:construct'] }))),
        startDate: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
        ),
        endDate: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          logs: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                appId: v.string(),
                method: v.string(),
                entries: v.array(
                  v.partial(
                    v.object({
                      caller: v.string(),
                      severity: v.string(),
                      method: v.string(),
                      timestamp: v.string(),
                      args: v.array(v.string()),
                    }),
                  ),
                ),
                startTime: v.string(),
                endTime: v.string(),
                totalTime: v.pipe(v.number(), v.integer()),
                _createdAt: v.string(),
                instanceId: v.string(),
                _updatedAt: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    ),
  getAppIdLogs: oc
    .route({
      method: 'GET',
      path: '/app/{id}/logs',
      tags: ['Manage Apps'],
      summary: "Get an App's Logs",
      description: "Use this endpoint to get a specific app's logs for your workspace.",
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'] })),
        method: v.optional(v.pipe(v.string(), v.metadata({ examples: ['app:construct'] }))),
        logLevel: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        startDate: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
        ),
        endDate: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          logs: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                appId: v.string(),
                method: v.string(),
                entries: v.array(
                  v.partial(
                    v.object({
                      caller: v.string(),
                      severity: v.string(),
                      method: v.string(),
                      timestamp: v.string(),
                      args: v.array(v.string()),
                    }),
                  ),
                ),
                startTime: v.string(),
                endTime: v.string(),
                totalTime: v.pipe(v.number(), v.integer()),
                _createdAt: v.string(),
                instanceId: v.string(),
                _updatedAt: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    ),
  postApiV1VideoConferenceJitsiUpdateTimeout: oc
    .route({
      method: 'POST',
      path: '/api/v1/video-conference/jitsi.update-timeout',
      tags: ['Jitsi App'],
      summary: 'Update Jitsi Timeout',
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.74.0        | Added       |',
    })
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('The room Id of the room to update the jitsi timeout.'),
        ),
      }),
    )
    .output(v.partial(v.object({ jitsiTimeout: v.string(), success: v.boolean() }))),
  getApiAppsMarketplace: oc
    .route({
      method: 'GET',
      path: '/api/apps/marketplace',
      tags: ['Manage Apps'],
      summary: 'List Marketplace Apps',
      description:
        'Get a list of all the apps on [Rocket.Chat marketplace](https://www.rocket.chat/marketplace).',
    })
    .output(
      v.array(
        v.partial(
          v.object({
            appId: v.string(),
            latest: v.partial(
              v.object({
                internalId: v.string(),
                id: v.string(),
                name: v.string(),
                nameSlug: v.string(),
                version: v.string(),
                categories: v.array(v.string()),
                languages: v.array(v.string()),
                shortDescription: v.string(),
                description: v.string(),
                privacyPolicySummary: v.string(),
                documentationUrl: v.string(),
                detailedDescription: v.partial(v.object({ raw: v.string(), rendered: v.string() })),
                detailedChangelog: v.partial(v.object({ raw: v.string(), rendered: v.string() })),
                requiredApiVersion: v.string(),
                author: v.partial(
                  v.object({ name: v.string(), support: v.string(), homepage: v.string() }),
                ),
                classFile: v.string(),
                iconFile: v.string(),
                iconFileData: v.string(),
                status: v.string(),
                changesNote: v.string(),
                internalChangesNote: v.string(),
                isVisible: v.boolean(),
                createdDate: v.string(),
                modifiedDate: v.string(),
                isPurchased: v.boolean(),
                isSubscribed: v.boolean(),
                subscriptionInfo: v.partial(
                  v.object({
                    typeOf: v.string(),
                    status: v.string(),
                    statusFromBilling: v.boolean(),
                    isSeatBased: v.boolean(),
                    seats: v.pipe(v.number(), v.integer()),
                    maxSeats: v.pipe(v.number(), v.integer()),
                    license: v.partial(
                      v.object({
                        license: v.string(),
                        version: v.pipe(v.number(), v.integer()),
                        expireDate: v.string(),
                      }),
                    ),
                    startDate: v.string(),
                    periodEnd: v.string(),
                    endDate: v.string(),
                    externallyManaged: v.boolean(),
                    isSubscribedViaBundle: v.boolean(),
                  }),
                ),
                addonId: v.string(),
                compileJobId: v.string(),
                compiled: v.boolean(),
                isEnterpriseOnly: v.boolean(),
                permissions: v.array(v.partial(v.object({ name: v.string() }))),
              }),
            ),
            isAddon: v.boolean(),
            addonId: v.string(),
            isEnterpriseOnly: v.boolean(),
            isBundle: v.boolean(),
            bundledAppIds: v.array(v.partial(v.object({}))),
            bundledIn: v.array(v.partial(v.object({}))),
            isPurchased: v.boolean(),
            isSubscribed: v.boolean(),
            subscriptionInfo: v.partial(
              v.object({
                typeOf: v.string(),
                status: v.string(),
                statusFromBilling: v.boolean(),
                isSeatBased: v.boolean(),
                seats: v.pipe(v.number(), v.integer()),
                maxSeats: v.pipe(v.number(), v.integer()),
                license: v.partial(
                  v.object({
                    license: v.string(),
                    version: v.pipe(v.number(), v.integer()),
                    expireDate: v.string(),
                  }),
                ),
                startDate: v.string(),
                periodEnd: v.string(),
                endDate: v.string(),
                externallyManaged: v.boolean(),
                isSubscribedViaBundle: v.boolean(),
              }),
            ),
            price: v.pipe(v.number(), v.integer()),
            purchaseType: v.string(),
            isUsageBased: v.boolean(),
            createdAt: v.string(),
            modifiedAt: v.string(),
          }),
        ),
      ),
    ),
  getApiAppsCategories: oc
    .route({
      method: 'GET',
      path: '/api/apps/categories',
      tags: ['Manage Apps'],
      summary: 'List App Categories',
      description:
        'Get a list of the various categories of apps on [Rocket.Chat marketplace](https://www.rocket.chat/marketplace).',
    })
    .output(
      v.array(
        v.partial(
          v.object({
            id: v.string(),
            title: v.string(),
            description: v.string(),
            hidden: v.boolean(),
            createdDate: v.string(),
            modifiedDate: v.string(),
          }),
        ),
      ),
    ),
  getApiAppsInstalled: oc
    .route({
      method: 'GET',
      path: '/api/apps/installed',
      tags: ['Manage Apps'],
      summary: 'List Installed Apps',
      description: 'Get a list of the installed apps on your workspace.',
    })
    .output(
      v.partial(
        v.object({
          apps: v.array(
            v.partial(
              v.object({
                id: v.string(),
                version: v.string(),
                requiredApiVersion: v.string(),
                iconFile: v.string(),
                author: v.partial(
                  v.object({ name: v.string(), homepage: v.string(), support: v.string() }),
                ),
                name: v.string(),
                nameSlug: v.string(),
                classFile: v.string(),
                description: v.string(),
                implements: v.array(v.partial(v.object({}))),
                iconFileContent: v.string(),
                status: v.string(),
                languages: v.partial(
                  v.object({
                    en: v.partial(
                      v.object({
                        params_example: v.string(),
                        command_description: v.string(),
                        bbb_url: v.string(),
                        bbb_url_description: v.string(),
                        bbb_shared_secret: v.string(),
                        bbb_shared_secret_description: v.string(),
                        bbb_register_hook: v.string(),
                        bbb_register_hook_description: v.string(),
                        bbb_additional_params: v.string(),
                        bbb_additional_params_Description: v.string(),
                      }),
                    ),
                    de: v.partial(
                      v.object({
                        bbb_additional_params: v.string(),
                        bbb_additional_params_Description: v.string(),
                      }),
                    ),
                  }),
                ),
                private: v.boolean(),
                migrated: v.boolean(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
    ),
  getAppsCount: oc
    .route({
      method: 'GET',
      path: '/apps/count',
      tags: ['Manage Apps'],
      summary: 'Get Apps Count',
      description:
        'Get a total count of apps in your workspace including private and public apps.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0     | Added       |',
    })
    .output(
      v.partial(
        v.object({
          totalMarketplaceEnabled: v.pipe(v.number(), v.integer()),
          totalPrivateEnabled: v.pipe(v.number(), v.integer()),
          maxMarketplaceApps: v.pipe(v.number(), v.integer()),
          maxPrivateApps: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    ),
  getAppsBuildExternalAppRequest: oc
    .route({
      method: 'GET',
      path: '/apps/buildExternalAppRequest',
      tags: ['Manage Apps'],
      summary: 'Generate External App Request Form',
      description:
        'Build an external app request form. This endpoint returns a link that workspace users can use to request an app externally without being in Rocket.Chat. ',
    })
    .output(v.partial(v.object({ url: v.string(), success: v.boolean() }))),
  getApiAppsAppId: oc
    .route({
      method: 'GET',
      path: '/api/apps/{appId}',
      tags: ['Manage Apps'],
      summary: 'Fetch details of an app',
      description:
        'Get all the details of an app in your workspace. The app must already be installed in your workspace. Permission required: `Manage Apps`.\n',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.metadata({ examples: ['d05142b1-60b6-4562-9940-86be9b548f43'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          app: v.partial(
            v.object({
              id: v.string(),
              version: v.string(),
              requiredApiVersion: v.string(),
              iconFile: v.string(),
              author: v.partial(
                v.object({ name: v.string(), homepage: v.string(), support: v.string() }),
              ),
              name: v.string(),
              nameSlug: v.string(),
              classFile: v.string(),
              description: v.string(),
              implements: v.array(v.partial(v.object({}))),
              permissions: v.array(v.partial(v.object({ name: v.string() }))),
              iconFileContent: v.string(),
              status: v.string(),
              languages: v.partial(v.object({})),
              private: v.boolean(),
              migrated: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    ),
  deleteApiAppsAppId: oc
    .route({
      method: 'DELETE',
      path: '/api/apps/{appId}',
      tags: ['Manage Apps'],
      summary: 'Uninstall an App',
      description: 'Uninstall an app from your workspace. Permission required: `Manage Apps`.',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.string(),
          v.metadata({ examples: ['d05142b1-60b6-4562-9940-86be9b548f43'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          app: v.partial(
            v.object({
              id: v.string(),
              version: v.string(),
              requiredApiVersion: v.string(),
              iconFile: v.string(),
              author: v.partial(
                v.object({ name: v.string(), homepage: v.string(), support: v.string() }),
              ),
              name: v.string(),
              nameSlug: v.string(),
              classFile: v.string(),
              description: v.string(),
              implements: v.array(v.partial(v.object({}))),
              permissions: v.array(v.partial(v.object({ name: v.string() }))),
              iconFileContent: v.string(),
              status: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    ),
}
