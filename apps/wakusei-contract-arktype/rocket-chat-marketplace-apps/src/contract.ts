import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        'app-id': type('string'),
        action: type('string').describe('The action can either be `handover` or `close-chat`. '),
        sessionId: type('string').describe('The ID of the Rasa session.'),
        'actionData?': type({
          'targetDepartment?': type('string').describe('The targeted department.'),
        }),
      }),
    )
    .output(type({ 'msg?': 'string' })),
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
      type({
        appId: type('string'),
        phoneNumbers: type('string[]').describe(
          'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
        ),
        connectedWhatsAppNo: type('string').describe(
          'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
        ),
        'targetAgent?': type('string').describe(
          'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
        ),
        'targetDepartment?': type('string').describe(
          'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
        ),
        template: type({
          'namespace?': 'string',
          'name?': 'string',
          'language?': type({ 'code?': 'string', 'policy?': 'string' }),
          'components?': type(
            type({
              'type?': 'string',
              'parameters?': type(type({ 'type?': 'string', 'text?': 'string' })).array(),
            }),
          ).array(),
        }).describe(
          'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' })),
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
      type({
        'app?': type({
          'id?': 'string',
          'version?': 'string',
          'requiredApiVersion?': 'string',
          'iconFile?': 'string',
          'author?': type({ 'name?': 'string', 'homepage?': 'string', 'support?': 'string' }),
          'name?': 'string',
          'nameSlug?': 'string',
          'classFile?': 'string',
          'description?': 'string',
          'implements?': type(type({})).array(),
          'iconFileContent?': 'string',
          'status?': 'string',
        }),
        'implemented?': type({
          'IPreMessageSentPrevent?': 'boolean',
          'IPreMessageSentExtend?': 'boolean',
          'IPreMessageSentModify?': 'boolean',
          'IPostMessageSent?': 'boolean',
          'IPreMessageDeletePrevent?': 'boolean',
          'IPostMessageDeleted?': 'boolean',
          'IPreMessageUpdatedPrevent?': 'boolean',
          'IPreMessageUpdatedExtend?': 'boolean',
          'IPreMessageUpdatedModify?': 'boolean',
          'IPostMessageUpdated?': 'boolean',
          'IPostMessageReacted?': 'boolean',
          'IPostMessageFollowed?': 'boolean',
          'IPostMessagePinned?': 'boolean',
          'IPostMessageStarred?': 'boolean',
          'IPostMessageReported?': 'boolean',
          'IPreRoomCreatePrevent?': 'boolean',
          'IPreRoomCreateExtend?': 'boolean',
          'IPreRoomCreateModify?': 'boolean',
          'IPostRoomCreate?': 'boolean',
          'IPreRoomDeletePrevent?': 'boolean',
          'IPostRoomDeleted?': 'boolean',
          'IPreRoomUserJoined?': 'boolean',
          'IPostRoomUserJoined?': 'boolean',
          'IPreRoomUserLeave?': 'boolean',
          'IPostRoomUserLeave?': 'boolean',
          'IPostExternalComponentOpened?': 'boolean',
          'IPostExternalComponentClosed?': 'boolean',
          'IUIKitInteractionHandler?': 'boolean',
          'IUIKitLivechatInteractionHandler?': 'boolean',
          'IPostLivechatRoomStarted?': 'boolean',
          'IPostLivechatRoomClosed?': 'boolean',
          'ILivechatRoomClosedHandler?': 'boolean',
          'IPostLivechatAgentAssigned?': 'boolean',
          'IPostLivechatAgentUnassigned?': 'boolean',
          'IPostLivechatRoomTransferred?': 'boolean',
          'IPostLivechatGuestSaved?': 'boolean',
          'IPostLivechatRoomSaved?': 'boolean',
          'IPreFileUpload?': 'boolean',
          'IPreEmailSent?': 'boolean',
          'IPostUserCreated?': 'boolean',
          'IPostUserUpdated?': 'boolean',
          'IPostUserDeleted?': 'boolean',
          'IPostUserLoggedIn?': 'boolean',
          'IPostUserLoggedOut?': 'boolean',
          'IPostUserStatusChanged?': 'boolean',
        }),
        'licenseValidation?': type({ 'errors?': type({}), 'warnings?': type({}) }),
        'success?': 'boolean',
      }),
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
      type({
        'appId?': type('string'),
        'logLevel?': type('string'),
        'method?': type('string'),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type('string'),
      }),
    )
    .output(
      type({
        'offset?': 'number.integer',
        'logs?': type(
          type({
            '_id?': 'string',
            'appId?': 'string',
            'method?': 'string',
            'entries?': type(
              type({
                'caller?': 'string',
                'severity?': 'string',
                'method?': 'string',
                'timestamp?': 'string',
                'args?': 'string[]',
              }),
            ).array(),
            'startTime?': 'string',
            'endTime?': 'string',
            'totalTime?': 'number.integer',
            '_createdAt?': 'string',
            'instanceId?': 'string',
            '_updatedAt?': 'string',
          }),
        ).array(),
        'count?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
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
      type({
        id: type('string'),
        'method?': type('string'),
        'logLevel?': type('string'),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type('string'),
      }),
    )
    .output(
      type({
        'offset?': 'number.integer',
        'logs?': type(
          type({
            '_id?': 'string',
            'appId?': 'string',
            'method?': 'string',
            'entries?': type(
              type({
                'caller?': 'string',
                'severity?': 'string',
                'method?': 'string',
                'timestamp?': 'string',
                'args?': 'string[]',
              }),
            ).array(),
            'startTime?': 'string',
            'endTime?': 'string',
            'totalTime?': 'number.integer',
            '_createdAt?': 'string',
            'instanceId?': 'string',
            '_updatedAt?': 'string',
          }),
        ).array(),
        'count?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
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
      type({
        roomId: type('string').describe('The room Id of the room to update the jitsi timeout.'),
      }),
    )
    .output(type({ 'jitsiTimeout?': 'string', 'success?': 'boolean' })),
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
      type(
        type({
          'appId?': 'string',
          'latest?': type({
            'internalId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'nameSlug?': 'string',
            'version?': 'string',
            'categories?': 'string[]',
            'languages?': 'string[]',
            'shortDescription?': 'string',
            'description?': 'string',
            'privacyPolicySummary?': 'string',
            'documentationUrl?': 'string',
            'detailedDescription?': type({ 'raw?': 'string', 'rendered?': 'string' }),
            'detailedChangelog?': type({ 'raw?': 'string', 'rendered?': 'string' }),
            'requiredApiVersion?': 'string',
            'author?': type({ 'name?': 'string', 'support?': 'string', 'homepage?': 'string' }),
            'classFile?': 'string',
            'iconFile?': 'string',
            'iconFileData?': 'string',
            'status?': 'string',
            'changesNote?': 'string',
            'internalChangesNote?': 'string',
            'isVisible?': 'boolean',
            'createdDate?': 'string',
            'modifiedDate?': 'string',
            'isPurchased?': 'boolean',
            'isSubscribed?': 'boolean',
            'subscriptionInfo?': type({
              'typeOf?': 'string',
              'status?': 'string',
              'statusFromBilling?': 'boolean',
              'isSeatBased?': 'boolean',
              'seats?': 'number.integer',
              'maxSeats?': 'number.integer',
              'license?': type({
                'license?': 'string',
                'version?': 'number.integer',
                'expireDate?': 'string',
              }),
              'startDate?': 'string',
              'periodEnd?': 'string',
              'endDate?': 'string',
              'externallyManaged?': 'boolean',
              'isSubscribedViaBundle?': 'boolean',
            }),
            'addonId?': 'string',
            'compileJobId?': 'string',
            'compiled?': 'boolean',
            'isEnterpriseOnly?': 'boolean',
            'permissions?': type(type({ 'name?': 'string' })).array(),
          }),
          'isAddon?': 'boolean',
          'addonId?': 'string',
          'isEnterpriseOnly?': 'boolean',
          'isBundle?': 'boolean',
          'bundledAppIds?': type(type({})).array(),
          'bundledIn?': type(type({})).array(),
          'isPurchased?': 'boolean',
          'isSubscribed?': 'boolean',
          'subscriptionInfo?': type({
            'typeOf?': 'string',
            'status?': 'string',
            'statusFromBilling?': 'boolean',
            'isSeatBased?': 'boolean',
            'seats?': 'number.integer',
            'maxSeats?': 'number.integer',
            'license?': type({
              'license?': 'string',
              'version?': 'number.integer',
              'expireDate?': 'string',
            }),
            'startDate?': 'string',
            'periodEnd?': 'string',
            'endDate?': 'string',
            'externallyManaged?': 'boolean',
            'isSubscribedViaBundle?': 'boolean',
          }),
          'price?': 'number.integer',
          'purchaseType?': 'string',
          'isUsageBased?': 'boolean',
          'createdAt?': 'string',
          'modifiedAt?': 'string',
        }),
      ).array(),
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
      type(
        type({
          'id?': 'string',
          'title?': 'string',
          'description?': 'string',
          'hidden?': 'boolean',
          'createdDate?': 'string',
          'modifiedDate?': 'string',
        }),
      ).array(),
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
      type({
        'apps?': type(
          type({
            'id?': 'string',
            'version?': 'string',
            'requiredApiVersion?': 'string',
            'iconFile?': 'string',
            'author?': type({ 'name?': 'string', 'homepage?': 'string', 'support?': 'string' }),
            'name?': 'string',
            'nameSlug?': 'string',
            'classFile?': 'string',
            'description?': 'string',
            'implements?': type(type({})).array(),
            'iconFileContent?': 'string',
            'status?': 'string',
            'languages?': type({
              'en?': type({
                'params_example?': 'string',
                'command_description?': 'string',
                'bbb_url?': 'string',
                'bbb_url_description?': 'string',
                'bbb_shared_secret?': 'string',
                'bbb_shared_secret_description?': 'string',
                'bbb_register_hook?': 'string',
                'bbb_register_hook_description?': 'string',
                'bbb_additional_params?': 'string',
                'bbb_additional_params_Description?': 'string',
              }),
              'de?': type({
                'bbb_additional_params?': 'string',
                'bbb_additional_params_Description?': 'string',
              }),
            }),
            'private?': 'boolean',
            'migrated?': 'boolean',
          }),
        ).array(),
        'success?': 'boolean',
      }),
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
      type({
        'totalMarketplaceEnabled?': 'number.integer',
        'totalPrivateEnabled?': 'number.integer',
        'maxMarketplaceApps?': 'number.integer',
        'maxPrivateApps?': 'number.integer',
        'success?': 'boolean',
      }),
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
    .output(type({ 'url?': 'string', 'success?': 'boolean' })),
  getApiAppsAppId: oc
    .route({
      method: 'GET',
      path: '/api/apps/{appId}',
      tags: ['Manage Apps'],
      summary: 'Fetch details of an app',
      description:
        'Get all the details of an app in your workspace. The app must already be installed in your workspace. Permission required: `Manage Apps`.\n',
    })
    .input(type({ appId: type('string') }))
    .output(
      type({
        'app?': type({
          'id?': 'string',
          'version?': 'string',
          'requiredApiVersion?': 'string',
          'iconFile?': 'string',
          'author?': type({ 'name?': 'string', 'homepage?': 'string', 'support?': 'string' }),
          'name?': 'string',
          'nameSlug?': 'string',
          'classFile?': 'string',
          'description?': 'string',
          'implements?': type(type({})).array(),
          'permissions?': type(type({ 'name?': 'string' })).array(),
          'iconFileContent?': 'string',
          'status?': 'string',
          'languages?': type({}),
          'private?': 'boolean',
          'migrated?': 'boolean',
        }),
        'success?': 'boolean',
      }),
    ),
  deleteApiAppsAppId: oc
    .route({
      method: 'DELETE',
      path: '/api/apps/{appId}',
      tags: ['Manage Apps'],
      summary: 'Uninstall an App',
      description: 'Uninstall an app from your workspace. Permission required: `Manage Apps`.',
    })
    .input(type({ appId: type('string') }))
    .output(
      type({
        'app?': type({
          'id?': 'string',
          'version?': 'string',
          'requiredApiVersion?': 'string',
          'iconFile?': 'string',
          'author?': type({ 'name?': 'string', 'homepage?': 'string', 'support?': 'string' }),
          'name?': 'string',
          'nameSlug?': 'string',
          'classFile?': 'string',
          'description?': 'string',
          'implements?': type(type({})).array(),
          'permissions?': type(type({ 'name?': 'string' })).array(),
          'iconFileContent?': 'string',
          'status?': 'string',
        }),
        'success?': 'boolean',
      }),
    ),
}
