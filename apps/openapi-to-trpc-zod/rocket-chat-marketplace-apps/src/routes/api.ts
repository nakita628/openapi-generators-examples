import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiAppsPublicAppIdIncoming: t.procedure
    .input(
      z.object({
        'app-id': z.string(),
        action: z
          .string()
          .meta({ description: 'The action can either be `handover` or `close-chat`. ' }),
        sessionId: z.string().meta({ description: 'The ID of the Rasa session.' }),
        actionData: z
          .object({
            targetDepartment: z
              .string()
              .meta({ description: 'The targeted department.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ msg: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppsPublicAppIdTemplateMessage: t.procedure
    .input(
      z.object({
        appId: z.string(),
        phoneNumbers: z
          .array(z.string())
          .meta({
            description:
              'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
          }),
        connectedWhatsAppNo: z
          .string()
          .meta({
            description:
              'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
          }),
        targetAgent: z
          .string()
          .meta({
            description:
              'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
          })
          .exactOptional(),
        targetDepartment: z
          .string()
          .meta({
            description:
              'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
          })
          .exactOptional(),
        template: z
          .object({
            namespace: z.string().exactOptional(),
            name: z.string().exactOptional(),
            language: z
              .object({ code: z.string().exactOptional(), policy: z.string().exactOptional() })
              .exactOptional(),
            components: z
              .array(
                z.object({
                  type: z.string().exactOptional(),
                  parameters: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        text: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApps: t.procedure
    .output(
      z.object({
        app: z
          .object({
            id: z.string().exactOptional(),
            version: z.string().exactOptional(),
            requiredApiVersion: z.string().exactOptional(),
            iconFile: z.string().exactOptional(),
            author: z
              .object({
                name: z.string().exactOptional(),
                homepage: z.string().exactOptional(),
                support: z.string().exactOptional(),
              })
              .exactOptional(),
            name: z.string().exactOptional(),
            nameSlug: z.string().exactOptional(),
            classFile: z.string().exactOptional(),
            description: z.string().exactOptional(),
            implements: z.array(z.object({})).exactOptional(),
            iconFileContent: z.string().exactOptional(),
            status: z.string().exactOptional(),
          })
          .exactOptional(),
        implemented: z
          .object({
            IPreMessageSentPrevent: z.boolean().exactOptional(),
            IPreMessageSentExtend: z.boolean().exactOptional(),
            IPreMessageSentModify: z.boolean().exactOptional(),
            IPostMessageSent: z.boolean().exactOptional(),
            IPreMessageDeletePrevent: z.boolean().exactOptional(),
            IPostMessageDeleted: z.boolean().exactOptional(),
            IPreMessageUpdatedPrevent: z.boolean().exactOptional(),
            IPreMessageUpdatedExtend: z.boolean().exactOptional(),
            IPreMessageUpdatedModify: z.boolean().exactOptional(),
            IPostMessageUpdated: z.boolean().exactOptional(),
            IPostMessageReacted: z.boolean().exactOptional(),
            IPostMessageFollowed: z.boolean().exactOptional(),
            IPostMessagePinned: z.boolean().exactOptional(),
            IPostMessageStarred: z.boolean().exactOptional(),
            IPostMessageReported: z.boolean().exactOptional(),
            IPreRoomCreatePrevent: z.boolean().exactOptional(),
            IPreRoomCreateExtend: z.boolean().exactOptional(),
            IPreRoomCreateModify: z.boolean().exactOptional(),
            IPostRoomCreate: z.boolean().exactOptional(),
            IPreRoomDeletePrevent: z.boolean().exactOptional(),
            IPostRoomDeleted: z.boolean().exactOptional(),
            IPreRoomUserJoined: z.boolean().exactOptional(),
            IPostRoomUserJoined: z.boolean().exactOptional(),
            IPreRoomUserLeave: z.boolean().exactOptional(),
            IPostRoomUserLeave: z.boolean().exactOptional(),
            IPostExternalComponentOpened: z.boolean().exactOptional(),
            IPostExternalComponentClosed: z.boolean().exactOptional(),
            IUIKitInteractionHandler: z.boolean().exactOptional(),
            IUIKitLivechatInteractionHandler: z.boolean().exactOptional(),
            IPostLivechatRoomStarted: z.boolean().exactOptional(),
            IPostLivechatRoomClosed: z.boolean().exactOptional(),
            ILivechatRoomClosedHandler: z.boolean().exactOptional(),
            IPostLivechatAgentAssigned: z.boolean().exactOptional(),
            IPostLivechatAgentUnassigned: z.boolean().exactOptional(),
            IPostLivechatRoomTransferred: z.boolean().exactOptional(),
            IPostLivechatGuestSaved: z.boolean().exactOptional(),
            IPostLivechatRoomSaved: z.boolean().exactOptional(),
            IPreFileUpload: z.boolean().exactOptional(),
            IPreEmailSent: z.boolean().exactOptional(),
            IPostUserCreated: z.boolean().exactOptional(),
            IPostUserUpdated: z.boolean().exactOptional(),
            IPostUserDeleted: z.boolean().exactOptional(),
            IPostUserLoggedIn: z.boolean().exactOptional(),
            IPostUserLoggedOut: z.boolean().exactOptional(),
            IPostUserStatusChanged: z.boolean().exactOptional(),
          })
          .exactOptional(),
        licenseValidation: z
          .object({ errors: z.object({}).exactOptional(), warnings: z.object({}).exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppsLogs: t.procedure
    .input(
      z.object({
        appId: z
          .string()
          .meta({ examples: ['4406213d-8624-4355-9641-29e65bf3e3bc'] })
          .exactOptional(),
        logLevel: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        method: z
          .string()
          .meta({ examples: ['app:construct'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2025-05-25T06:06:45.954Z'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2025-05-25T06:06:45.954Z'] })
          .exactOptional(),
        offset: z
          .number()
          .meta({ examples: [50] })
          .exactOptional(),
        count: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        offset: z.int().exactOptional(),
        logs: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              appId: z.string().exactOptional(),
              method: z.string().exactOptional(),
              entries: z
                .array(
                  z.object({
                    caller: z.string().exactOptional(),
                    severity: z.string().exactOptional(),
                    method: z.string().exactOptional(),
                    timestamp: z.string().exactOptional(),
                    args: z.array(z.string()).exactOptional(),
                  }),
                )
                .exactOptional(),
              startTime: z.string().exactOptional(),
              endTime: z.string().exactOptional(),
              totalTime: z.int().exactOptional(),
              _createdAt: z.string().exactOptional(),
              instanceId: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceJitsiUpdateTimeout: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({ description: 'The room Id of the room to update the jitsi timeout.' }),
      }),
    )
    .output(
      z.object({ jitsiTimeout: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppsMarketplace: t.procedure
    .output(
      z.array(
        z.object({
          appId: z.string().exactOptional(),
          latest: z
            .object({
              internalId: z.string().exactOptional(),
              id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              nameSlug: z.string().exactOptional(),
              version: z.string().exactOptional(),
              categories: z.array(z.string()).exactOptional(),
              languages: z.array(z.string()).exactOptional(),
              shortDescription: z.string().exactOptional(),
              description: z.string().exactOptional(),
              privacyPolicySummary: z.string().exactOptional(),
              documentationUrl: z.string().exactOptional(),
              detailedDescription: z
                .object({ raw: z.string().exactOptional(), rendered: z.string().exactOptional() })
                .exactOptional(),
              detailedChangelog: z
                .object({ raw: z.string().exactOptional(), rendered: z.string().exactOptional() })
                .exactOptional(),
              requiredApiVersion: z.string().exactOptional(),
              author: z
                .object({
                  name: z.string().exactOptional(),
                  support: z.string().exactOptional(),
                  homepage: z.string().exactOptional(),
                })
                .exactOptional(),
              classFile: z.string().exactOptional(),
              iconFile: z.string().exactOptional(),
              iconFileData: z.string().exactOptional(),
              status: z.string().exactOptional(),
              changesNote: z.string().exactOptional(),
              internalChangesNote: z.string().exactOptional(),
              isVisible: z.boolean().exactOptional(),
              createdDate: z.string().exactOptional(),
              modifiedDate: z.string().exactOptional(),
              isPurchased: z.boolean().exactOptional(),
              isSubscribed: z.boolean().exactOptional(),
              subscriptionInfo: z
                .object({
                  typeOf: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                  statusFromBilling: z.boolean().exactOptional(),
                  isSeatBased: z.boolean().exactOptional(),
                  seats: z.int().exactOptional(),
                  maxSeats: z.int().exactOptional(),
                  license: z
                    .object({
                      license: z.string().exactOptional(),
                      version: z.int().exactOptional(),
                      expireDate: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  startDate: z.string().exactOptional(),
                  periodEnd: z.string().exactOptional(),
                  endDate: z.string().exactOptional(),
                  externallyManaged: z.boolean().exactOptional(),
                  isSubscribedViaBundle: z.boolean().exactOptional(),
                })
                .exactOptional(),
              addonId: z.string().exactOptional(),
              compileJobId: z.string().exactOptional(),
              compiled: z.boolean().exactOptional(),
              isEnterpriseOnly: z.boolean().exactOptional(),
              permissions: z.array(z.object({ name: z.string().exactOptional() })).exactOptional(),
            })
            .exactOptional(),
          isAddon: z.boolean().exactOptional(),
          addonId: z.string().exactOptional(),
          isEnterpriseOnly: z.boolean().exactOptional(),
          isBundle: z.boolean().exactOptional(),
          bundledAppIds: z.array(z.object({})).exactOptional(),
          bundledIn: z.array(z.object({})).exactOptional(),
          isPurchased: z.boolean().exactOptional(),
          isSubscribed: z.boolean().exactOptional(),
          subscriptionInfo: z
            .object({
              typeOf: z.string().exactOptional(),
              status: z.string().exactOptional(),
              statusFromBilling: z.boolean().exactOptional(),
              isSeatBased: z.boolean().exactOptional(),
              seats: z.int().exactOptional(),
              maxSeats: z.int().exactOptional(),
              license: z
                .object({
                  license: z.string().exactOptional(),
                  version: z.int().exactOptional(),
                  expireDate: z.string().exactOptional(),
                })
                .exactOptional(),
              startDate: z.string().exactOptional(),
              periodEnd: z.string().exactOptional(),
              endDate: z.string().exactOptional(),
              externallyManaged: z.boolean().exactOptional(),
              isSubscribedViaBundle: z.boolean().exactOptional(),
            })
            .exactOptional(),
          price: z.int().exactOptional(),
          purchaseType: z.string().exactOptional(),
          isUsageBased: z.boolean().exactOptional(),
          createdAt: z.string().exactOptional(),
          modifiedAt: z.string().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppsCategories: t.procedure
    .output(
      z.array(
        z.object({
          id: z.string().exactOptional(),
          title: z.string().exactOptional(),
          description: z.string().exactOptional(),
          hidden: z.boolean().exactOptional(),
          createdDate: z.string().exactOptional(),
          modifiedDate: z.string().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppsInstalled: t.procedure
    .output(
      z.object({
        apps: z
          .array(
            z.object({
              id: z.string().exactOptional(),
              version: z.string().exactOptional(),
              requiredApiVersion: z.string().exactOptional(),
              iconFile: z.string().exactOptional(),
              author: z
                .object({
                  name: z.string().exactOptional(),
                  homepage: z.string().exactOptional(),
                  support: z.string().exactOptional(),
                })
                .exactOptional(),
              name: z.string().exactOptional(),
              nameSlug: z.string().exactOptional(),
              classFile: z.string().exactOptional(),
              description: z.string().exactOptional(),
              implements: z.array(z.object({})).exactOptional(),
              iconFileContent: z.string().exactOptional(),
              status: z.string().exactOptional(),
              languages: z
                .object({
                  en: z
                    .object({
                      params_example: z.string().exactOptional(),
                      command_description: z.string().exactOptional(),
                      bbb_url: z.string().exactOptional(),
                      bbb_url_description: z.string().exactOptional(),
                      bbb_shared_secret: z.string().exactOptional(),
                      bbb_shared_secret_description: z.string().exactOptional(),
                      bbb_register_hook: z.string().exactOptional(),
                      bbb_register_hook_description: z.string().exactOptional(),
                      bbb_additional_params: z.string().exactOptional(),
                      bbb_additional_params_Description: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  de: z
                    .object({
                      bbb_additional_params: z.string().exactOptional(),
                      bbb_additional_params_Description: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              private: z.boolean().exactOptional(),
              migrated: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppsAppId: t.procedure
    .input(
      z.object({ appId: z.string().meta({ examples: ['d05142b1-60b6-4562-9940-86be9b548f43'] }) }),
    )
    .output(
      z.object({
        app: z
          .object({
            id: z.string().exactOptional(),
            version: z.string().exactOptional(),
            requiredApiVersion: z.string().exactOptional(),
            iconFile: z.string().exactOptional(),
            author: z
              .object({
                name: z.string().exactOptional(),
                homepage: z.string().exactOptional(),
                support: z.string().exactOptional(),
              })
              .exactOptional(),
            name: z.string().exactOptional(),
            nameSlug: z.string().exactOptional(),
            classFile: z.string().exactOptional(),
            description: z.string().exactOptional(),
            implements: z.array(z.object({})).exactOptional(),
            permissions: z.array(z.object({ name: z.string().exactOptional() })).exactOptional(),
            iconFileContent: z.string().exactOptional(),
            status: z.string().exactOptional(),
            languages: z.object({}).exactOptional(),
            private: z.boolean().exactOptional(),
            migrated: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppsAppId: t.procedure
    .input(
      z.object({ appId: z.string().meta({ examples: ['d05142b1-60b6-4562-9940-86be9b548f43'] }) }),
    )
    .output(
      z.object({
        app: z
          .object({
            id: z.string().exactOptional(),
            version: z.string().exactOptional(),
            requiredApiVersion: z.string().exactOptional(),
            iconFile: z.string().exactOptional(),
            author: z
              .object({
                name: z.string().exactOptional(),
                homepage: z.string().exactOptional(),
                support: z.string().exactOptional(),
              })
              .exactOptional(),
            name: z.string().exactOptional(),
            nameSlug: z.string().exactOptional(),
            classFile: z.string().exactOptional(),
            description: z.string().exactOptional(),
            implements: z.array(z.object({})).exactOptional(),
            permissions: z.array(z.object({ name: z.string().exactOptional() })).exactOptional(),
            iconFileContent: z.string().exactOptional(),
            status: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
