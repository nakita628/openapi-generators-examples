import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1LivechatUsersType: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        type: z.string(),
        onlyAvailable: z.boolean().exactOptional(),
        showIdleAgents: z.boolean().exactOptional(),
        excludeId: z.string().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        users: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              status: z.string().exactOptional(),
              statusLivechat: z.string().exactOptional(),
              name: z.string().exactOptional(),
              emails: z
                .array(
                  z.object({
                    address: z.string().exactOptional(),
                    verified: z.boolean().exactOptional(),
                  }),
                )
                .exactOptional(),
              livechat: z.string().exactOptional(),
              departments: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatUsersType: t.procedure
    .input(
      z.object({
        type: z.string(),
        username: z.string().meta({ description: 'The user name that you want to register.' }),
      }),
    )
    .output(
      z.object({
        user: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatUsersTypeId: t.procedure
    .input(z.object({ type: z.string(), _id: z.string() }))
    .output(
      z.object({
        user: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
            status: z.string().exactOptional(),
            statusLivechat: z.string().exactOptional(),
            emails: z
              .array(
                z.object({
                  address: z.string().exactOptional(),
                  verified: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            livechat: z
              .object({ maxNumberSimultaneousChat: z.string().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatUsersTypeId: t.procedure
    .input(z.object({ type: z.string(), _id: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAgentInfoRidToken: t.procedure
    .input(z.object({ rid: z.string(), token: z.string() }))
    .output(
      z.object({
        agent: z
          .object({
            _id: z.string().exactOptional(),
            emails: z
              .array(
                z.object({
                  address: z.string().exactOptional(),
                  verified: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            status: z.string().exactOptional(),
            name: z.string().exactOptional(),
            username: z.string().exactOptional(),
            livechat: z
              .object({ maxNumberSimultaneousChat: z.string().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAgentNextToken: t.procedure
    .input(z.object({ token: z.string() }))
    .output(
      z.object({
        agent: z
          .object({
            _id: z.string().exactOptional(),
            emails: z
              .array(
                z.object({
                  address: z.string().exactOptional(),
                  verified: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            name: z.string().exactOptional(),
            username: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatAgentsSaveInfo: t.procedure
    .input(
      z.object({
        agentId: z.string().meta({ description: "Enter the agent's ID." }),
        agentData: z
          .object({})
          .meta({ description: 'Enter the agent data that you want to update.' }),
        agentDepartments: z
          .array(z.string())
          .meta({
            description:
              "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatAgentStatus: t.procedure
    .input(
      z.object({
        agentId: z
          .string()
          .meta({
            description:
              'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
            examples: ['J6Q87AnWP5aNc9xhx'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ status: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContact: t.procedure
    .input(z.object({ contactId: z.string() }))
    .output(
      z.object({
        contact: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            status: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            department: z.string().exactOptional(),
            name: z.string().exactOptional(),
            visitorEmails: z
              .array(z.object({ address: z.string().exactOptional() }))
              .exactOptional(),
            phone: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
            livechatData: z.object({}).exactOptional(),
          })
          .nullable()
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelContact: t.procedure
    .input(
      z.object({
        token: z
          .string()
          .meta({
            description:
              'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
          }),
        name: z.string().meta({ description: 'The contact name.' }),
        email: z.string().meta({ description: 'The contact email.' }).exactOptional(),
        phone: z.string().meta({ description: 'The contact phone number.' }).exactOptional(),
        contactManager: z
          .object({ username: z.string().exactOptional() })
          .meta({ description: "The contact manager's user name." })
          .exactOptional(),
      }),
    )
    .output(z.object({ contact: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContactSearch: t.procedure
    .input(
      z.object({
        email: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        custom: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        contact: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            status: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            department: z.string().exactOptional(),
            name: z.string().exactOptional(),
            visitorEmails: z
              .array(z.object({ address: z.string().exactOptional() }))
              .exactOptional(),
            lastChat: z
              .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
              .exactOptional(),
            livechatData: z.object({ hobby: z.string().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelContacts: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: "The contact's name." }),
        phones: z
          .array(z.string())
          .meta({ description: "An array of the contact's phone number(s)." }),
        emails: z
          .array(z.string())
          .meta({ description: "An array of the contact's email address(es)." }),
        customFields: z.object({}).meta({ description: 'The custom fields.' }).exactOptional(),
        contactManager: z
          .string()
          .meta({ description: "The contact manager's ID." })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ contactId: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelContactsUpdate: t.procedure
    .input(z.object({}))
    .output(
      z.object({
        contact: z
          .object({
            _id: z.string().exactOptional(),
            createdAt: z.string().exactOptional(),
            name: z.string().exactOptional(),
            emails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
            phones: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
            channels: z
              .array(
                z.object({
                  name: z.string().exactOptional(),
                  visitor: z
                    .object({
                      visitorId: z.string().exactOptional(),
                      source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                    })
                    .exactOptional(),
                  blocked: z.boolean().exactOptional(),
                  verified: z.boolean().exactOptional(),
                  details: z
                    .object({
                      type: z.string().exactOptional(),
                      destination: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  lastChat: z
                    .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            customFields: z.object({}).exactOptional(),
            unknown: z.boolean().exactOptional(),
            preRegistration: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            conflictingFields: z.array(z.object({})).exactOptional(),
            lastChat: z
              .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
              .exactOptional(),
            contactManager: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelContactsConflicts: t.procedure
    .input(
      z.object({
        contactId: z.string().meta({ description: "The contact's ID." }),
        name: z.string().meta({ description: "The contact's name." }).exactOptional(),
        customFields: z
          .object({ field1: z.string().exactOptional(), field2: z.string().exactOptional() })
          .meta({ description: 'You can enter custom fields if you have created any.' })
          .exactOptional(),
        contactManager: z
          .string()
          .meta({ description: "The contact's assigned agent or manager." })
          .exactOptional(),
        wipeConflicts: z
          .boolean()
          .meta({ description: 'To overwrite the old data with the new details, enter `true`.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            _id: z.string().exactOptional(),
            createdAt: z.string().exactOptional(),
            name: z.string().exactOptional(),
            channels: z
              .array(
                z.object({
                  name: z.string().exactOptional(),
                  visitor: z
                    .object({
                      visitorId: z.string().exactOptional(),
                      source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                    })
                    .exactOptional(),
                  blocked: z.boolean().exactOptional(),
                  verified: z.boolean().exactOptional(),
                  details: z
                    .object({
                      type: z.string().exactOptional(),
                      destination: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  lastChat: z
                    .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                    .exactOptional(),
                  field: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  verifiedAt: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            customFields: z
              .object({ field1: z.string().exactOptional(), field2: z.string().exactOptional() })
              .exactOptional(),
            unknown: z.boolean().exactOptional(),
            preRegistration: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastChat: z
              .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
              .exactOptional(),
            activity: z.array(z.string()).exactOptional(),
            emails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
            phones: z.array(z.object({})).exactOptional(),
            conflictingFields: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContactsGet: t.procedure
    .input(z.object({ contactId: z.string().meta({ examples: ['673c76df47a6c9b89dd263d8'] }) }))
    .output(
      z.object({
        contact: z
          .object({
            _id: z.string().exactOptional(),
            createdAt: z.string().exactOptional(),
            name: z.string().exactOptional(),
            channels: z
              .array(
                z.object({
                  name: z.string().exactOptional(),
                  visitor: z
                    .object({
                      visitorId: z.string().exactOptional(),
                      source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                    })
                    .exactOptional(),
                  blocked: z.boolean().exactOptional(),
                  verified: z.boolean().exactOptional(),
                  details: z
                    .object({
                      type: z.string().exactOptional(),
                      destination: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  lastChat: z
                    .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                    .exactOptional(),
                  field: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  verifiedAt: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            customFields: z
              .object({
                'social-number': z.string().exactOptional(),
                address: z.string().exactOptional(),
                'zip-code': z.string().exactOptional(),
              })
              .exactOptional(),
            unknown: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastChat: z
              .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
              .exactOptional(),
            conflictingFields: z.array(z.object({})).exactOptional(),
            emails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
            contactManager: z.string().exactOptional(),
            phones: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContactsSearch: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        searchText: z
          .string()
          .meta({ examples: ['John'] })
          .exactOptional(),
        unknown: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        contacts: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              createdAt: z.string().exactOptional(),
              name: z.string().exactOptional(),
              emails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
              phones: z.array(z.object({})).exactOptional(),
              channels: z
                .array(
                  z.object({
                    name: z.string().exactOptional(),
                    visitor: z
                      .object({
                        visitorId: z.string().exactOptional(),
                        source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                      })
                      .exactOptional(),
                    blocked: z.boolean().exactOptional(),
                    verified: z.boolean().exactOptional(),
                    details: z
                      .object({
                        type: z.string().exactOptional(),
                        destination: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    lastChat: z
                      .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              customFields: z
                .object({ 'social-number': z.string().exactOptional() })
                .exactOptional(),
              unknown: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              conflictingFields: z.array(z.object({})).exactOptional(),
              lastChat: z
                .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                .exactOptional(),
              contactManager: z
                .object({
                  _id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContactsChannels: t.procedure
    .input(z.object({ contactId: z.string().meta({ examples: ['673653b997f0fbcd657f0ebf'] }) }))
    .output(
      z.object({
        channels: z
          .array(
            z.object({
              name: z.string().exactOptional(),
              visitor: z
                .object({
                  visitorId: z.string().exactOptional(),
                  source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                })
                .exactOptional(),
              blocked: z.boolean().exactOptional(),
              verified: z.boolean().exactOptional(),
              details: z
                .object({
                  type: z.string().exactOptional(),
                  destination: z.string().exactOptional(),
                })
                .exactOptional(),
              lastChat: z
                .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                .exactOptional(),
              field: z.string().exactOptional(),
              value: z.string().exactOptional(),
              verifiedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContactsHistory: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        contactId: z.string().meta({ examples: ['673653b997f0fbcd657f0ebf'] }),
        source: z
          .string()
          .meta({ examples: ['widget'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContactsCheckExistence: t.procedure
    .input(
      z.object({
        contactId: z
          .string()
          .meta({ examples: ['673c76df47a6c9b89dd263d8'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['example@mail.com'] })
          .exactOptional(),
        phone: z
          .string()
          .meta({ examples: ['01234567843'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ exists: z.boolean().exactOptional(), success: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelContactsBlock: t.procedure
    .input(
      z.object({
        visitor: z
          .object({
            visitorId: z
              .string()
              .meta({
                description:
                  "Enter the visitor ID of the contact that you want to block. To get the visitor ID, you can use the <a href='https://developer.rocket.chat/apidocs/search-omnichannel-contacts' target='_blank'>Search Omnichannel Contacts</a> endpoint.",
                examples: ['68f0d2c201e202fefed83672'],
              }),
            source: z
              .object({
                type: z
                  .string()
                  .meta({
                    description:
                      'Enter the type of channel from which you want to block the contact.',
                    examples: ['widget'],
                  }),
              })
              .meta({
                description:
                  "The source object contains the channels from which you want to block the contact. To get the room types, you can use the <a href='https://developer.rocket.chat/apidocs/view-omnichannel-room-sources' target='_blank'>View Omnichannel Room Sources</a> endpoint.",
              }),
          })
          .meta({
            description:
              'The visitor object contains the details of the contact that you want to block.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelContactsUnblock: t.procedure
    .input(
      z.object({
        visitor: z
          .object({
            visitorId: z
              .string()
              .meta({
                description: 'Enter the visitor ID of the contact that you want to unblock.',
                examples: ['68f0d2c201e202fefed83672'],
              }),
            source: z
              .object({
                type: z
                  .string()
                  .meta({
                    description:
                      'Enter the type of channel from which you want to unblock the contact.',
                    examples: ['widget'],
                  }),
              })
              .meta({
                description:
                  'The source object contains the channels from which you want to unblock the contact.',
              }),
          })
          .meta({
            description:
              'The visitor object contains the details of the contact that you want to unblock.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsAgentOverview: t.procedure
    .input(
      z.object({
        name: z.string(),
        from: z.string(),
        to: z.string(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        head: z.array(z.object({ name: z.string().exactOptional() })).exactOptional(),
        data: z
          .array(z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsOverview: t.procedure
    .input(
      z.object({
        name: z.string(),
        from: z.string(),
        to: z.string(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          title: z.string().exactOptional(),
          value: z.xor([z.string(), z.int()]).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatConfig: t.procedure
    .input(z.object({ token: z.string().exactOptional(), department: z.string().exactOptional() }))
    .output(
      z.object({
        config: z
          .object({
            enabled: z.boolean().exactOptional(),
            settings: z
              .object({
                registrationForm: z.boolean().exactOptional(),
                allowSwitchingDepartments: z.boolean().exactOptional(),
                nameFieldRegistrationForm: z.boolean().exactOptional(),
                emailFieldRegistrationForm: z.boolean().exactOptional(),
                displayOfflineForm: z.boolean().exactOptional(),
                videoCall: z.boolean().exactOptional(),
                fileUpload: z.boolean().exactOptional(),
                language: z.string().exactOptional(),
                transcript: z.boolean().exactOptional(),
                historyMonitorType: z.string().exactOptional(),
                forceAcceptDataProcessingConsent: z.boolean().exactOptional(),
                showConnecting: z.boolean().exactOptional(),
                agentHiddenInfo: z.boolean().exactOptional(),
                clearLocalStorageWhenChatEnded: z.boolean().exactOptional(),
                limitTextLength: z.boolean().exactOptional(),
              })
              .exactOptional(),
            theme: z
              .object({
                title: z.string().exactOptional(),
                color: z.string().exactOptional(),
                offlineTitle: z.string().exactOptional(),
                offlineColor: z.string().exactOptional(),
                actionLinks: z
                  .array(
                    z.object({
                      icon: z.string().exactOptional(),
                      i18nLabel: z.string().exactOptional(),
                      method_id: z.string().exactOptional(),
                      params: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            messages: z
              .object({
                offlineMessage: z.string().exactOptional(),
                offlineSuccessMessage: z.string().exactOptional(),
                offlineUnavailableMessage: z.string().exactOptional(),
                conversationFinishedMessage: z.string().exactOptional(),
                transcriptMessage: z.string().exactOptional(),
              })
              .exactOptional(),
            survey: z
              .object({
                items: z.array(z.string()).exactOptional(),
                values: z.array(z.string()).exactOptional(),
              })
              .exactOptional(),
            departments: z
              .array(
                z.object({
                  _id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  showOnRegistration: z.boolean().exactOptional(),
                  showOnOfflineForm: z.boolean().exactOptional(),
                  departmentsAllowedToForward: z.array(z.string()).exactOptional(),
                }),
              )
              .exactOptional(),
            online: z.boolean().exactOptional(),
            guest: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                token: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            room: z
              .object({
                _id: z.string().exactOptional(),
                servedBy: z
                  .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                  .exactOptional(),
                open: z.boolean().exactOptional(),
              })
              .exactOptional(),
            agent: z
              .object({
                _id: z.string().exactOptional(),
                emails: z
                  .array(
                    z.object({
                      address: z.string().exactOptional(),
                      verified: z.boolean().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                name: z.string().exactOptional(),
                username: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatRooms: t.procedure
    .input(
      z.object({
        agents: z.array(z.string()).exactOptional(),
        departmentId: z.string().exactOptional(),
        open: z.boolean().exactOptional(),
        createdAt: z.string().exactOptional(),
        closedAt: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        customFields: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        onhold: z.boolean().exactOptional(),
        queued: z.string().exactOptional(),
        units: z.array(z.string()).exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              lm: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              t: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              v: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  token: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                })
                .exactOptional(),
              servedBy: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                })
                .exactOptional(),
              cl: z.boolean().exactOptional(),
              open: z.boolean().exactOptional(),
              waitingResponse: z.boolean().exactOptional(),
              departmentId: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  token: z.string().exactOptional(),
                  alias: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  newRoom: z.boolean().exactOptional(),
                  showConnecting: z.boolean().exactOptional(),
                })
                .exactOptional(),
              metrics: z
                .object({ v: z.object({ lq: z.string().exactOptional() }).exactOptional() })
                .exactOptional(),
              livechatData: z.object({ docId: z.string().exactOptional() }).exactOptional(),
              tags: z.array(z.string()).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatRoom: t.procedure
    .input(
      z.object({
        token: z.string(),
        rid: z.string().exactOptional(),
        agentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        room: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            t: z.string().exactOptional(),
            v: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                token: z.string().exactOptional(),
                status: z.string().exactOptional(),
                lastMessageTs: z.string().exactOptional(),
              })
              .exactOptional(),
            departmentId: z.string().exactOptional(),
            default: z.boolean().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            open: z.boolean().exactOptional(),
            msgs: z.int().exactOptional(),
            ts: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lm: z.string().exactOptional(),
            customFields: z
              .object({ salesforceCrmContactId: z.string().exactOptional() })
              .exactOptional(),
            usersCount: z.int().exactOptional(),
            cl: z.boolean().exactOptional(),
            departmentAncestors: z.array(z.string()).exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                token: z.string().exactOptional(),
                alias: z.string().exactOptional(),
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
                newRoom: z.boolean().exactOptional(),
                showConnecting: z.boolean().exactOptional(),
              })
              .exactOptional(),
            metrics: z
              .object({
                reaction: z
                  .object({
                    fd: z.string().exactOptional(),
                    ft: z.number().exactOptional(),
                    tt: z.number().exactOptional(),
                  })
                  .exactOptional(),
                response: z
                  .object({
                    avg: z.number().exactOptional(),
                    fd: z.string().exactOptional(),
                    ft: z.number().exactOptional(),
                    total: z.int().exactOptional(),
                    tt: z.number().exactOptional(),
                  })
                  .exactOptional(),
                v: z.object({ lq: z.string().exactOptional() }).exactOptional(),
                servedBy: z.object({ lr: z.string().exactOptional() }).exactOptional(),
              })
              .exactOptional(),
            servedBy: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                ts: z.string().exactOptional(),
              })
              .exactOptional(),
            waitingResponse: z.boolean().exactOptional(),
          })
          .exactOptional(),
        newRoom: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomClose: t.procedure
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room ID.', examples: ['XFzMqgn33DcsQkpJp'] }),
        token: z
          .string()
          .meta({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] }),
      }),
    )
    .output(
      z.object({
        rid: z.string().exactOptional(),
        comment: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomCloseByUser: t.procedure
    .input(
      z.object({
        rid: z
          .string()
          .meta({ description: 'Enter the room ID.', examples: ['8ceKgWvo5qT5TrCRN'] }),
        comment: z
          .string()
          .meta({
            description:
              'Add a description for closing the room. It is required when the [`Request comment when closing conversation`](https://docs.rocket.chat/docs/omnichannel-admins-guide) setting is enabled.',
          })
          .exactOptional(),
        forceClose: z
          .boolean()
          .meta({
            description:
              'Use this parameter to forcefully close a room. Before using this parameter, make sure to enable the [`Force Close Conversation API`](https://docs.rocket.chat/v1/docs/omnichannel-admins-guide#api) setting in **Manage > Workspace > Settings > Omnichannel > API**. Exercise caution when using this parameter and reserve it for situations involving misconfigured rooms.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Add [tags](https://docs.rocket.chat/docs/tags).' })
          .exactOptional(),
        generateTranscriptPdf: z
          .boolean()
          .meta({
            description: 'Enter whether you want to generate a conversation transcript PDF.',
          })
          .exactOptional(),
        transcriptEmail: z
          .object({
            sendToVisitor: z
              .boolean()
              .meta({
                description: 'Enter whether you want to send the transcript to the visitor.',
              })
              .exactOptional(),
            requestData: z
              .object({
                email: z
                  .string()
                  .meta({
                    description:
                      "Enter the visitor's email ID to whom you want to send the transcript.",
                  })
                  .exactOptional(),
                subject: z
                  .string()
                  .meta({ description: 'Enter a subject for the email.' })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatRoomJoin: t.procedure
    .input(z.object({ roomId: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomSaveInfo: t.procedure
    .input(
      z.object({
        guestData: z
          .object({
            _id: z.string().meta({ description: 'The guest ID.' }),
            name: z.string().meta({ description: 'The name  of the guest.' }).exactOptional(),
            email: z.string().meta({ description: 'The email of the guest.' }).exactOptional(),
            phone: z.string().meta({ description: 'The contact of the guest. ' }).exactOptional(),
            livechatData: z
              .object({})
              .meta({ description: 'Custom fields information.' })
              .exactOptional(),
          })
          .exactOptional(),
        roomData: z
          .object({
            _id: z.string().meta({ description: 'The room ID.' }),
            topic: z.string().meta({ description: 'The topic of the room.' }).exactOptional(),
            tags: z
              .array(z.string())
              .meta({ description: 'An array of tags to be associated with the room.' })
              .exactOptional(),
            priorityId: z
              .string()
              .meta({ description: 'The priority ID of the room.' })
              .exactOptional(),
            slaId: z
              .string()
              .meta({ description: 'The SLA priority ID of the room.' })
              .exactOptional(),
            livechatData: z
              .object({})
              .meta({ description: 'Custom fields information.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomForward: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The room ID.' }),
        userId: z.string().meta({ description: 'The new agent ID.' }).exactOptional(),
        departmentId: z.string().meta({ description: 'The new department ID.' }).exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatTransferHistoryRid: t.procedure
    .input(
      z.object({
        rid: z.string(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        history: z.array(z.object({})).exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        data: z
          .object({
            history: z
              .array(
                z.object({
                  transferredBy: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                      type: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  ts: z.string().exactOptional(),
                  scope: z.string().exactOptional(),
                  previousDepartment: z.string().exactOptional(),
                  nextDepartment: z
                    .object({ _id: z.string().exactOptional(), name: z.string().exactOptional() })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            count: z.int().exactOptional(),
            offset: z.int().exactOptional(),
            total: z.int().exactOptional(),
            success: z.boolean().exactOptional(),
          })
          .exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomSurvey: t.procedure
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        token: z.string().meta({ description: 'The visitor token.' }),
        data: z
          .array(z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }))
          .meta({ description: 'An array of object with `name` and `value` to provide feedback.' }),
      }),
    )
    .output(
      z.object({
        rid: z.string().exactOptional(),
        data: z.object({ additionalFeedback: z.string().exactOptional() }).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomOnHold: t.procedure
    .input(z.object({ roomId: z.string().meta({ description: 'Active Omnichannel room ID.' }) }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatUploadRid: t.procedure
    .input(z.object({ rid: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        rid: z.string().exactOptional(),
        msg: z.string().exactOptional(),
        token: z.string().exactOptional(),
        file: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            type: z.string().exactOptional(),
          })
          .exactOptional(),
        attachments: z
          .array(
            z.object({
              ts: z.string().exactOptional(),
              title: z.string().exactOptional(),
              title_link: z.string().exactOptional(),
              title_link_download: z.boolean().exactOptional(),
              image_dimensions: z
                .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                .exactOptional(),
              image_preview: z.string().exactOptional(),
              image_url: z.string().exactOptional(),
              image_type: z.string().exactOptional(),
              image_size: z.int().exactOptional(),
              type: z.string().exactOptional(),
              description: z.string().exactOptional(),
              descriptionMd: z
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
            }),
          )
          .exactOptional(),
        alias: z.string().exactOptional(),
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
        newRoom: z.boolean().exactOptional(),
        showConnecting: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomRidPriority: t.procedure
    .input(
      z.object({
        rid: z.string(),
        priorityId: z.string().meta({ description: 'The ID of the priority to set.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatRoomRidPriority: t.procedure
    .input(z.object({ rid: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomsRemoveAllClosedRooms: t.procedure
    .output(
      z.object({ removedRooms: z.int().exactOptional(), success: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomsDelete: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the ID of the closed livechat room that you want to delete.',
            examples: ['nXHYnNu38qKRRtZDi'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomResumeOnHold: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the Omnichannel room ID that you want to resume.',
            examples: ['dCBiZX3XPWyPsa6pt'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatRoomsFilters: t.procedure
    .output(
      z.object({
        filters: z
          .array(
            z.object({
              type: z.string().exactOptional(),
              id: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              sidebarIcon: z.string().exactOptional(),
              defaultIcon: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatVisitorDepartmentTransfer: t.procedure
    .input(
      z.object({
        token: z
          .string()
          .meta({
            description: 'Enter the visitor token.',
            examples: ['2c9035b72dec31be7e9ccbb3cbd9952394ea41c1517b76c528d403c00a3fccf9'],
          }),
        rid: z
          .string()
          .meta({ description: 'Enter the room ID.', examples: ['dCBiZX3XPWyPsa6pt'] }),
        department: z
          .string()
          .meta({
            description: 'Enter the department ID to which you want to transfer the chat.',
            examples: ['68304887113ac52640bc1ca6'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartment: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        showArchived: z.boolean().exactOptional(),
        onlyMyDepartments: z.boolean().exactOptional(),
        excludeDepartmentId: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              description: z.string().exactOptional(),
              showOnRegistration: z.boolean().exactOptional(),
              showOnOfflineForm: z.boolean().exactOptional(),
              requestTagBeforeClosingChat: z.boolean().exactOptional(),
              email: z.string().exactOptional(),
              chatClosingTags: z.array(z.object({})).exactOptional(),
              offlineMessageChannelName: z.string().exactOptional(),
              abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
              waitingQueueMessage: z.string().exactOptional(),
              departmentsAllowedToForward: z.array(z.object({})).exactOptional(),
              fallbackForwardDepartment: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              numAgents: z.int().exactOptional(),
              type: z.string().exactOptional(),
              businessHourId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatDepartment: t.procedure
    .input(
      z.object({
        department: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether you want to enable the department. The value can be boolean true or false.',
              }),
            showOnRegistration: z
              .boolean()
              .meta({
                description:
                  'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget. The value can be boolean true or false.',
              }),
            name: z.string().meta({ description: 'The name of the department you are creating.' }),
            email: z.string().meta({ description: 'The email ID associated with the department.' }),
            showOnOfflineForm: z
              .boolean()
              .meta({
                description:
                  'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
              }),
            description: z
              .string()
              .meta({ description: 'A description of your department.' })
              .exactOptional(),
          })
          .meta({ description: 'The object which takes the department details.' }),
        agents: z
          .array(
            z.object({
              agentId: z
                .string()
                .meta({ description: 'The agent ID that you want to assign to the department.' })
                .exactOptional(),
              order: z
                .int()
                .meta({
                  description:
                    'Determines agent priority when multiple agents have the same chat count. Agents with lower order values are assigned chats before others.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'The object with the agent details that you want to add to the department.',
          })
          .exactOptional(),
        departmentUnit: z
          .object({
            _id: z
              .string()
              .meta({ description: 'The id of the unit to assign the department.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        department: z
          .object({
            enabled: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            numAgents: z.int().exactOptional(),
            showOnRegistration: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            _id: z.string().exactOptional(),
          })
          .exactOptional(),
        agents: z
          .array(
            z.object({
              agentId: z.string().exactOptional(),
              count: z.int().exactOptional(),
              order: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartmentId: t.procedure
    .input(z.object({ includeAgents: z.boolean().exactOptional(), _id: z.string() }))
    .output(
      z.object({
        department: z
          .object({
            _id: z.string().exactOptional(),
            enabled: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            numAgents: z.int().exactOptional(),
            showOnRegistration: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        agents: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              agentId: z.string().exactOptional(),
              departmentId: z.string().exactOptional(),
              username: z.string().exactOptional(),
              count: z.int().exactOptional(),
              order: z.int().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LivechatDepartmentId: t.procedure
    .input(
      z.object({
        _id: z.string(),
        department: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether you want to enable the department. The value can be boolean true or false.',
              }),
            showOnRegistration: z
              .boolean()
              .meta({
                description:
                  'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.\nThe value can be boolean true or false.',
              }),
            name: z.string().meta({ description: 'The name of the department you are creating.' }),
            email: z.string().meta({ description: 'The email ID associated with the department.' }),
            showOnOfflineForm: z
              .boolean()
              .meta({
                description:
                  'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
              }),
            description: z
              .string()
              .meta({ description: 'A description of your department.' })
              .exactOptional(),
          })
          .meta({ description: 'The object which takes the department details.' }),
        agents: z
          .array(
            z.object({
              agentId: z
                .string()
                .meta({ description: 'The agent ID that you want to assign to the department.' })
                .exactOptional(),
              count: z.string().exactOptional(),
              order: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        departmentUnit: z
          .object({
            _id: z
              .string()
              .meta({ description: 'The id of the unit to assign the department.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        department: z
          .object({
            _id: z.string().exactOptional(),
            enabled: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            numAgents: z.int().exactOptional(),
            showOnRegistration: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        agents: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              agentId: z.string().exactOptional(),
              departmentId: z.string().exactOptional(),
              username: z.string().exactOptional(),
              count: z.int().exactOptional(),
              order: z.int().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatDepartmentId: t.procedure
    .input(z.object({ _id: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartmentAutocomplete: t.procedure
    .input(
      z.object({
        selector: z.string(),
        onlyMyDepartments: z.boolean().exactOptional(),
        showArchived: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        items: z
          .array(z.object({ _id: z.string().exactOptional(), name: z.string().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartmentIdAgents: t.procedure
    .input(
      z.object({
        _id: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        agents: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              agentId: z.string().exactOptional(),
              departmentId: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              count: z.int().exactOptional(),
              departmentEnabled: z.boolean().exactOptional(),
              order: z.int().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatDepartmentIdAgents: t.procedure
    .input(
      z.object({
        _id: z.string(),
        upsert: z
          .array(
            z.object({
              agentId: z.string().meta({ description: 'The agent ID.' }),
              username: z.string().meta({ description: 'The user name of the agent.' }),
            }),
          )
          .meta({ description: 'The object that contains the agent details.' }),
        remove: z
          .array(z.object({}))
          .meta({
            description: 'The object containing the details of the agent that you want to remove.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartmentListByIds: t.procedure
    .input(z.object({ ids: z.string() }))
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              description: z.string().exactOptional(),
              showOnRegistration: z.boolean().exactOptional(),
              showOnOfflineForm: z.boolean().exactOptional(),
              requestTagBeforeClosingChat: z.boolean().exactOptional(),
              email: z.string().exactOptional(),
              chatClosingTags: z.array(z.object({})).exactOptional(),
              offlineMessageChannelName: z.string().exactOptional(),
              abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
              waitingQueueMessage: z.string().exactOptional(),
              departmentsAllowedToForward: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              numAgents: z.int().exactOptional(),
              ancestors: z.array(z.string()).exactOptional(),
              maxNumberSimultaneousChat: z.string().exactOptional(),
              type: z.string().exactOptional(),
              visitorInactivityTimeoutInSeconds: z.string().exactOptional(),
              parentId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsAmountOfChats: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        start: z.string(),
        end: z.string(),
        answered: z.boolean().exactOptional(),
        departmentId: z
          .string()
          .meta({ examples: ['64181a0728384134ed600dcc'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(z.object({ rooms: z.int().exactOptional(), _id: z.string().exactOptional() }))
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsAverageServiceTime: t.procedure
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              averageServiceTimeInSeconds: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTime: t.procedure
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              averageChatDurationTimeInSeconds: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsTotalServiceTime: t.procedure
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              chats: z.int().exactOptional(),
              serviceTimeDuration: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsAverageWaitingTime: t.procedure
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              averageWaitingTimeInSeconds: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsTotalTransferredChats: t.procedure
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              numberOfTransferredRooms: z.int().exactOptional(),
              _id: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChats: t.procedure
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({ abandonedRooms: z.int().exactOptional(), _id: z.string().exactOptional() }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChats: t.procedure
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              percentageOfAbandonedChats: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartmentsArchived: t.procedure
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              showOnRegistration: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              email: z.string().exactOptional(),
              showOnOfflineForm: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
              allowReceiveForwardOffline: z.boolean().exactOptional(),
              chatClosingTags: z.array(z.object({})).exactOptional(),
              departmentsAllowedToForward: z.array(z.object({})).exactOptional(),
              description: z.string().exactOptional(),
              fallbackForwardDepartment: z.string().exactOptional(),
              offlineMessageChannelName: z.string().exactOptional(),
              requestTagBeforeClosingChat: z.boolean().exactOptional(),
              waitingQueueMessage: z.string().exactOptional(),
              numAgents: z.int().exactOptional(),
              ancestors: z.array(z.string()).exactOptional(),
              parentId: z.string().exactOptional(),
              archived: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatDepartmentIdArchive: t.procedure
    .input(z.object({ _id: z.string().meta({ examples: ['693fc4b0ddfe6ceaf280f7f6'] }) }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatDepartmentIdUnarchive: t.procedure
    .input(z.object({ _id: z.string().meta({ examples: ['693fc4b0ddfe6ceaf280f7f6'] }) }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartmentIsDepartmentCreationAvailable: t.procedure
    .output(
      z.object({
        isDepartmentCreationAvailable: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatCustomFieldsSave: t.procedure
    .input(
      z.object({
        customFieldId: z
          .string()
          .meta({
            description: 'If you want to update an existing custom field, enter the `field` value.',
            examples: ['address'],
          })
          .exactOptional(),
        customFieldData: z
          .object({
            field: z
              .string()
              .meta({ description: 'Enter a value for the field.', examples: ['address'] })
              .exactOptional(),
            label: z
              .string()
              .meta({ description: 'Enter a label for the field.', examples: ['address-line'] })
              .exactOptional(),
            visibility: z
              .string()
              .meta({
                description:
                  'The only options are `hidden` or `visible`. When visible, the custom field is displayed in the contact or room info for agents.',
              })
              .exactOptional(),
            scope: z
              .string()
              .meta({
                description:
                  'Set the scope of the custom field. The options are: `visitor` and `room`.\r\nRefer to the user guide for details.',
                examples: ['visitor'],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Set the input type of this field. The options are: `input` and `select`.',
                examples: ['input'],
              })
              .exactOptional(),
            searchable: z
              .boolean()
              .meta({
                description:
                  'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
              })
              .exactOptional(),
            regexp: z
              .string()
              .meta({
                description:
                  'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
                examples: ['[a-z]'],
              })
              .exactOptional(),
            required: z
              .boolean()
              .meta({ description: 'Set whether or not this field should be mandatory.' })
              .exactOptional(),
            defaultValue: z
              .string()
              .meta({ description: 'Enter a default value for the field.', examples: ['default'] })
              .exactOptional(),
            options: z
              .string()
              .meta({
                description:
                  'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
                examples: ['optionA, optionB'],
              })
              .exactOptional(),
            public: z
              .boolean()
              .meta({
                description:
                  'If enabled, the custom field will be displayed in external applications, such as Livechat.',
              })
              .exactOptional(),
          })
          .meta({ description: 'In this object, provide the custom field data.' }),
      }),
    )
    .output(
      z.object({
        customField: z
          .object({
            label: z.string().exactOptional(),
            scope: z.string().exactOptional(),
            visibility: z.string().exactOptional(),
            type: z.string().exactOptional(),
            searchable: z.boolean().exactOptional(),
            regexp: z.string().exactOptional(),
            required: z.boolean().exactOptional(),
            defaultValue: z.string().exactOptional(),
            options: z.string().exactOptional(),
            public: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatCustomField: t.procedure
    .input(
      z.object({
        token: z.string().meta({ description: 'The visitor token.' }),
        key: z.string().meta({ description: 'The custom field.' }),
        value: z.string().meta({ description: 'The value you want to set for the custom field.' }),
        overwrite: z.boolean().meta({ description: 'Overwrite the value of the custom field.' }),
      }),
    )
    .output(
      z.object({
        field: z
          .object({
            key: z.string().exactOptional(),
            value: z.string().exactOptional(),
            overwrite: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatCustomFields: t.procedure
    .input(
      z.object({
        token: z.string().meta({ description: 'The visitor token.' }),
        customFields: z
          .array(
            z.object({
              key: z.string().meta({ description: 'The custom field.' }),
              value: z
                .string()
                .meta({ description: 'The value you want to set for the custom field.' }),
              overwrite: z
                .boolean()
                .meta({ description: 'Overwrite the value of the custom field.' }),
            }),
          )
          .meta({
            description: 'The object in which you must enter the custom field information.',
          }),
      }),
    )
    .output(
      z.object({
        fields: z
          .array(
            z.object({
              Key: z.string().exactOptional(),
              value: z.string().exactOptional(),
              overwrite: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatCustomFields: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        customFields: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              label: z.string().exactOptional(),
              scope: z.string().exactOptional(),
              visibility: z.string().exactOptional(),
              regexp: z.string().exactOptional(),
              searchable: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              required: z.boolean().exactOptional(),
              defaultValue: z.string().exactOptional(),
              options: z.string().exactOptional(),
              public: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              id: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatCustomFieldsId: t.procedure
    .input(z.object({ _id: z.string() }))
    .output(
      z.object({
        customField: z
          .object({
            _id: z.string().exactOptional(),
            label: z.string().exactOptional(),
            scope: z.string().exactOptional(),
            visibility: z.string().exactOptional(),
            regexp: z.string().exactOptional(),
            searchable: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            required: z.boolean().exactOptional(),
            defaultValue: z.string().exactOptional(),
            options: z.string().exactOptional(),
            public: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            id: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatCustomFieldsDelete: t.procedure
    .input(
      z.object({
        customFieldId: z
          .string()
          .meta({
            description: 'Enter the custom field name that you want to delete.',
            examples: ['class'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatPageVisited: t.procedure
    .input(
      z.object({
        token: z.string().meta({ description: 'Enter the visitor token.' }),
        rid: z.string().meta({ description: 'Enter the room ID.' }).exactOptional(),
        pageInfo: z
          .object({
            change: z.string(),
            title: z.string(),
            location: z.object({ href: z.string() }),
          })
          .meta({ description: 'Enter the page information' }),
      }),
    )
    .output(
      z.object({
        page: z
          .object({
            msg: z.string().exactOptional(),
            navigation: z
              .object({
                page: z
                  .object({
                    change: z.string().exactOptional(),
                    title: z.string().exactOptional(),
                    location: z.object({ href: z.string().exactOptional() }).exactOptional(),
                  })
                  .exactOptional(),
                token: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatTranscript: t.procedure
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        token: z.string().meta({ description: 'The visitor token.' }),
        email: z
          .string()
          .meta({ description: "The visitor's email ID where the transcript should be sent." }),
      }),
    )
    .output(z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatTranscriptRid: t.procedure
    .input(
      z.object({
        rid: z.string(),
        email: z
          .string()
          .meta({ description: 'The email address where the transcript should be sent.' }),
        subject: z.string().meta({ description: 'The subject of the email.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatTranscriptRid: t.procedure
    .input(z.object({ rid: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelRidRequestTranscript: t.procedure
    .input(z.object({ rid: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAgentsAgentIdDepartments: t.procedure
    .input(z.object({ agentId: z.string() }))
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              agentId: z.string().exactOptional(),
              departmentId: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              count: z.int().exactOptional(),
              departmentEnabled: z.boolean().exactOptional(),
              order: z.int().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsAgentsAverageServiceTime: t.procedure
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        agents: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              averageServiceTimeInSeconds: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsAgentsTotalServiceTime: t.procedure
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        agents: z
          .array(
            z.object({
              chats: z.int().exactOptional(),
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              serviceTimeDuration: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsAgentsAvailableForServiceHistory: t.procedure
    .input(
      z.object({
        start: z.string(),
        end: z.string(),
        fullReport: z.boolean().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        agents: z
          .array(
            z.object({
              serviceHistory: z
                .array(
                  z.object({
                    startedAt: z.string().exactOptional(),
                    stoppedAt: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              availableTimeInSeconds: z.int().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAppearance: t.procedure
    .output(
      z.object({
        appearance: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              type: z.string().exactOptional(),
              group: z.string().exactOptional(),
              public: z.boolean().exactOptional(),
              i18nLabel: z.string().exactOptional(),
              packageValue: z.boolean().exactOptional(),
              valueSource: z.string().exactOptional(),
              hidden: z.boolean().exactOptional(),
              blocked: z.boolean().exactOptional(),
              sorter: z.int().exactOptional(),
              i18nDescription: z.string().exactOptional(),
              autocomplete: z.boolean().exactOptional(),
              ts: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              createdAt: z.string().exactOptional(),
              value: z.boolean().exactOptional(),
              secret: z.boolean().exactOptional(),
              section: z.string().exactOptional(),
              enterprise: z.boolean().exactOptional(),
              requiredOnWizard: z.boolean().exactOptional(),
              env: z.boolean().exactOptional(),
              enableQuery: z.string().exactOptional(),
              editor: z.string().exactOptional(),
              packageEditor: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatAppearance: t.procedure
    .input(z.array(z.object({ _id: z.string(), value: z.boolean() })))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatBusinessHours: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        businessHours: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              active: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              workHours: z
                .array(
                  z.object({
                    day: z.string().exactOptional(),
                    start: z
                      .object({
                        time: z.string().exactOptional(),
                        utc: z
                          .object({
                            dayOfWeek: z.string().exactOptional(),
                            time: z.string().exactOptional(),
                          })
                          .exactOptional(),
                        cron: z
                          .object({
                            dayOfWeek: z.string().exactOptional(),
                            time: z.string().exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    finish: z
                      .object({
                        time: z.string().exactOptional(),
                        utc: z
                          .object({
                            dayOfWeek: z.string().exactOptional(),
                            time: z.string().exactOptional(),
                          })
                          .exactOptional(),
                        cron: z
                          .object({
                            dayOfWeek: z.string().exactOptional(),
                            time: z.string().exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    open: z.boolean().exactOptional(),
                  }),
                )
                .exactOptional(),
              timezone: z
                .object({ name: z.string().exactOptional(), utc: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              departmentsToApplyBusinessHour: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatBusinessHour: t.procedure
    .output(
      z.object({
        businessHour: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            active: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            workHours: z
              .array(
                z.object({
                  day: z.string().exactOptional(),
                  start: z
                    .object({
                      time: z.string().exactOptional(),
                      utc: z
                        .object({
                          dayOfWeek: z.string().exactOptional(),
                          time: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      cron: z
                        .object({
                          dayOfWeek: z.string().exactOptional(),
                          time: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  finish: z
                    .object({
                      time: z.string().exactOptional(),
                      utc: z
                        .object({
                          dayOfWeek: z.string().exactOptional(),
                          time: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      cron: z
                        .object({
                          dayOfWeek: z.string().exactOptional(),
                          time: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  code: z.int().exactOptional(),
                  open: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            timezone: z
              .object({ name: z.string().exactOptional(), utc: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatBusinessHoursRemove: t.procedure
    .input(
      z.object({
        _id: z
          .string()
          .meta({
            description: 'Enter the business hour ID that you want to delete.',
            examples: ['6953aca46ff48667974be88c'],
          }),
        type: z
          .string()
          .meta({
            description: 'Enter the type of the business hour. It can be `default` or `custom`.',
            examples: ['default'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatBusinessHoursSave: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({
            description: 'Enter a name for the business hour.',
            examples: ['Support Business Hour'],
          }),
        timezoneName: z
          .string()
          .meta({
            description:
              'Enter the timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
            examples: ['Asia/Bangkok'],
          }),
        daysOpen: z
          .array(z.string().meta({ examples: ['["Monday", "Tuesday", "Wednesday"]'] }))
          .meta({
            description: 'Enter the days of the week that the business hour will apply to.',
          }),
        departmentsToApplyBusinessHour: z
          .string()
          .meta({
            description: 'Enter the department ID to which the business hour must be applied.',
            examples: ['68304887113ac52640bc1ca6'],
          }),
        active: z
          .boolean()
          .meta({
            description:
              'Enter whether or not the business hour must be active as soon as it is created.',
          }),
        type: z
          .string()
          .meta({
            description: 'Enter the type of the business hour. It can be `default` or `custom`.',
          }),
        workHours: z
          .array(
            z.object({
              day: z
                .string()
                .meta({ description: 'Enter the day of the week.', examples: ['Monday'] }),
              start: z
                .string()
                .meta({
                  description: 'Enter the start time of the business hour.',
                  examples: ['08:00:00'],
                }),
              finish: z
                .string()
                .meta({
                  description: 'Enter the end time of the business hour.',
                  examples: ['16:00:00'],
                }),
              open: z
                .boolean()
                .default(true)
                .meta({
                  description:
                    'Enter whether or not this work hour is active. If you set this as `false`, the work hour will not be included in the business hour.',
                }),
            }),
          )
          .meta({
            description:
              'Enter the work hours for each open day. Make sure to include the day you have added to the `daysOpen` parameter. Otherwise, it will not be included in the business hour.',
          }),
        _id: z
          .string()
          .meta({
            description: 'Use this parameter to update an existing business hour.',
            examples: ['668c72e86dfe572b40b90e30'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsConversationTotalizers: t.procedure
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        totalizers: z
          .array(z.object({ title: z.string().exactOptional(), value: z.int().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizers: t.procedure
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        totalizers: z
          .array(z.object({ title: z.string().exactOptional(), value: z.string().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsChatsTotalizers: t.procedure
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsProductivityTotalizers: t.procedure
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        totalizers: z
          .array(z.object({ title: z.string().exactOptional(), value: z.string().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsChartsChats: t.procedure
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        open: z.int().exactOptional(),
        closed: z.int().exactOptional(),
        queued: z.int().exactOptional(),
        onhold: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgent: t.procedure
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        'test.cat': z
          .object({ open: z.int().exactOptional(), closed: z.int().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsChartsAgentsStatus: t.procedure
    .input(z.object({ departmentId: z.string().exactOptional() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        offline: z.int().exactOptional(),
        away: z.int().exactOptional(),
        busy: z.int().exactOptional(),
        available: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartment: t.procedure
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        Test: z
          .object({ open: z.int().exactOptional(), closed: z.int().exactOptional() })
          .exactOptional(),
        Sales: z
          .object({ open: z.int().exactOptional(), closed: z.int().exactOptional() })
          .exactOptional(),
        Finance: z
          .object({ open: z.int().exactOptional(), closed: z.int().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsChartsTimings: t.procedure
    .input(
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    )
    .output(
      z.object({
        response: z
          .object({ avg: z.int().exactOptional(), longest: z.int().exactOptional() })
          .exactOptional(),
        reaction: z
          .object({ avg: z.int().exactOptional(), longest: z.int().exactOptional() })
          .exactOptional(),
        chatDuration: z
          .object({ avg: z.int().exactOptional(), longest: z.int().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatLivechatAnalyticsDashboardsChartsData: t.procedure
    .input(
      z.object({
        start: z.string().meta({ examples: ['2025-01-01'] }),
        end: z.string().meta({ examples: ['2025-10-01'] }),
        chartName: z.string().meta({ examples: ['Total_conversations'] }),
        departmentId: z
          .string()
          .meta({ examples: ['64181a0728384134ed600dcc'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        chartLabel: z.string().exactOptional(),
        dataLabels: z.array(z.string()).exactOptional(),
        dataPoints: z.array(z.int()).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatInquiriesList: t.procedure
    .input(
      z.object({
        department: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        inquiries: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              name: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              status: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatInquiriesTake: t.procedure
    .input(
      z.object({
        inquiryId: z.string().meta({ description: 'The inquiry ID.' }),
        userId: z
          .string()
          .meta({
            description:
              "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatInquiriesQueuedForUser: t.procedure
    .input(
      z.object({
        department: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        inquiries: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              name: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              department: z.string().exactOptional(),
              message: z.string().exactOptional(),
              status: z.string().exactOptional(),
              v: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  token: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                })
                .exactOptional(),
              t: z.string().exactOptional(),
              queueOrder: z.int().exactOptional(),
              estimatedWaitingTimeQueue: z.int().exactOptional(),
              estimatedServiceTimeAt: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatInquiriesGetOne: t.procedure
    .input(z.object({ roomId: z.string() }))
    .output(
      z.object({
        inquiry: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            name: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            message: z.string().exactOptional(),
            status: z.string().exactOptional(),
            v: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                token: z.string().exactOptional(),
                status: z.string().exactOptional(),
                activity: z.array(z.string()).exactOptional(),
              })
              .exactOptional(),
            t: z.string().exactOptional(),
            priorityWeight: z.int().exactOptional(),
            estimatedWaitingTimeQueue: z.int().exactOptional(),
            source: z.object({ type: z.string().exactOptional() }).exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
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
            takenAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LivechatInquirySetSLA: t.procedure
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The room ID.' }),
        sla: z.string().meta({ description: 'Name or ID of the SLA policy.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatInquiriesReturnAsInquiry: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({ description: 'Enter the room ID that you want to return to the queue.' }),
        departmentId: z
          .string()
          .meta({ description: 'Enter the department ID that the chat is part of.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ result: z.boolean().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatIntegrationsSettings: t.procedure
    .output(
      z.object({
        settings: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              autocomplete: z.boolean().exactOptional(),
              blocked: z.boolean().exactOptional(),
              createdAt: z.string().exactOptional(),
              group: z.string().exactOptional(),
              hidden: z.boolean().exactOptional(),
              i18nDescription: z.string().exactOptional(),
              i18nLabel: z.string().exactOptional(),
              packageValue: z.string().exactOptional(),
              secret: z.boolean().exactOptional(),
              section: z.string().exactOptional(),
              sorter: z.int().exactOptional(),
              ts: z.string().exactOptional(),
              type: z.string().exactOptional(),
              value: z.string().exactOptional(),
              valueSource: z.string().exactOptional(),
              meteorSettingsValue: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatQueue: t.procedure
    .input(
      z.object({
        departmentId: z.string().exactOptional(),
        agentId: z.string().exactOptional(),
        includeOfflineAgents: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        queue: z
          .array(
            z.object({
              chats: z.int().exactOptional(),
              user: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                })
                .exactOptional(),
              department: z
                .object({ _id: z.string().exactOptional(), name: z.string().exactOptional() })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatSmsIncomingService: t.procedure
    .input(
      z.object({
        service: z.string(),
        From: z.string().exactOptional(),
        To: z.string().exactOptional(),
        Body: z.string().exactOptional(),
        ToCountry: z.string().exactOptional(),
        ToState: z.string().exactOptional(),
        ToCity: z.string().exactOptional(),
        ToZip: z.string().exactOptional(),
        FromCountry: z.string().exactOptional(),
        FromState: z.string().exactOptional(),
        FromCity: z.string().exactOptional(),
        FromZip: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatConfigRouting: t.procedure
    .output(
      z.object({
        config: z
          .object({
            previewRoom: z.boolean().exactOptional(),
            showConnecting: z.boolean().exactOptional(),
            showQueue: z.boolean().exactOptional(),
            showQueueLink: z.boolean().exactOptional(),
            returnQueue: z.boolean().exactOptional(),
            enableTriggerAction: z.boolean().exactOptional(),
            autoAssignAgent: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatTriggers: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        triggers: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              description: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              runOnce: z.boolean().exactOptional(),
              conditions: z
                .array(
                  z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }),
                )
                .exactOptional(),
              actions: z
                .array(
                  z.object({
                    name: z.string().exactOptional(),
                    params: z
                      .object({
                        sender: z.string().exactOptional(),
                        msg: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatTriggers: t.procedure
    .input(
      z.object({
        _id: z
          .string()
          .meta({
            description: 'If you want to update a trigger, enter the trigger ID.',
            examples: ['65fa8f42482d68e364'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Enter a name for the trigger.', examples: ['test-trigger'] }),
        description: z
          .string()
          .meta({
            description: 'Enter a description for the trigger.',
            examples: ['Test trigger with the endpoint.'],
          }),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the trigger is enabled for use or not.' }),
        runOnce: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether the trigger will be run only once for each visitor.' }),
        conditions: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description:
                    'The condition that should take place for the trigger to execute. The possible values are:\n* `time-on-site`: The amount of time a visitor is on the site.\n* `page-url`: The site URL that a visitor visits.\n* `chat-opened-by-visitor`: The chat is opened by the visitor.\n* `after-guest-registration`: The guest is registered to the chat.',
                })
                .exactOptional(),
              value: z
                .xor([z.number(), z.string()])
                .meta({
                  description:
                    'Enter the value of the `page-url` (string) or the `time-on-site`, in seconds (number). Otherwise, you can enter `null`.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Enter the conditions for the trigger to execute.' }),
        actions: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description:
                    'The name of the trigger action that takes place. The possible values are:\r\n* `send-message`: A message is sent to the visitor.\r\n* `use-external-service`: An external service is used for the trigger action.',
                })
                .exactOptional(),
              params: z
                .object({
                  sender: z
                    .string()
                    .meta({
                      description:
                        'The sender of the trigger action. The possible values are:\r\n* `queue`: Impersonate the next available agent in the queue.\r\n* `custom`: Use a specific agent or bot.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description:
                        'Enter the name of the agent or bot that you want to use, if the `sender` is `custom`.',
                    })
                    .exactOptional(),
                  msg: z
                    .string()
                    .meta({
                      description:
                        'Enter a message for the visitor, if the action `name` is `send-message`.',
                    })
                    .exactOptional(),
                  serviceUrl: z
                    .string()
                    .meta({
                      description:
                        'Enter the external service URL you want to use, if the action `name` is `use-external-service`.',
                      examples: ['http://localhost:3000/api/vX'],
                    })
                    .exactOptional(),
                  serviceTimeout: z
                    .number()
                    .meta({
                      description:
                        'Enter the service timeout value, in seconds, if the action `name` is `use-external-service`.',
                      examples: [5000],
                    })
                    .exactOptional(),
                  serviceFallbackMessage: z
                    .string()
                    .meta({
                      description:
                        'Enter a message when the service is not accessible, if the action `name` is `use-external-service`.',
                      examples: ['Were sorry, we cannot complete your request'],
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Enter the parameter values for the trigger action.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The actions that take place once the trigger is executed.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatTriggersId: t.procedure
    .input(z.object({ _id: z.string() }))
    .output(
      z.object({
        trigger: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            enabled: z.boolean().exactOptional(),
            runOnce: z.boolean().exactOptional(),
            conditions: z
              .array(
                z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }),
              )
              .exactOptional(),
            actions: z
              .array(
                z.object({
                  name: z.string().exactOptional(),
                  params: z
                    .object({ sender: z.string().exactOptional(), msg: z.string().exactOptional() })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatTriggersId: t.procedure
    .input(z.object({ _id: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatTriggersExternalServiceTest: t.procedure
    .input(
      z.object({
        webhookUrl: z
          .string()
          .meta({
            description: 'Enter the external webhook URL.',
            examples: ['https://webhook.site/2f5df6a1-592c-4d9f-8f36-ab15ca3caf23'],
          }),
        timeout: z
          .string()
          .meta({
            description:
              'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
            examples: ['10000'],
          }),
        fallbackMessage: z
          .string()
          .default('Request timeout')
          .meta({ description: 'Enter the message to send after the timeout ends.' }),
      }),
    )
    .output(
      z.object({
        triggerId: z.string().exactOptional(),
        response: z
          .object({
            statusCode: z.int().exactOptional(),
            contents: z
              .array(z.object({ msg: z.string().exactOptional(), order: z.int().exactOptional() }))
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatMonitors: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        monitors: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              emails: z
                .array(
                  z.object({
                    address: z.string().exactOptional(),
                    verified: z.boolean().exactOptional(),
                  }),
                )
                .exactOptional(),
              status: z.string().exactOptional(),
              name: z.string().exactOptional(),
              statusLivechat: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatMonitorsUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        emails: z
          .array(
            z.object({
              address: z.string().exactOptional(),
              verified: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
        name: z.string().exactOptional(),
        statusLivechat: z.string().exactOptional(),
        livechat: z
          .object({ maxNumberSimultaneousChat: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatMonitorsDelete: t.procedure
    .input(
      z.object({
        username: z
          .string()
          .meta({
            description: 'Enter the username that you want to remove as the monitor.',
            examples: ['test.user'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatMonitorsCreate: t.procedure
    .input(
      z.object({
        username: z
          .string()
          .meta({
            description: 'Enter the username that you want to add as monitor.',
            examples: ['test.user'],
          }),
      }),
    )
    .output(
      z.object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        roles: z.array(z.string()).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatPriorities: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        priorities: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              i18n: z.string().exactOptional(),
              sortItem: z.int().exactOptional(),
              dirty: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatPrioritiesPriorityId: t.procedure
    .input(z.object({ priorityId: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        i18n: z.string().exactOptional(),
        sortItem: z.int().exactOptional(),
        dirty: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LivechatPrioritiesPriorityId: t.procedure
    .input(
      z.object({
        priorityId: z.string(),
        name: z.string().meta({ description: 'The name of the priority.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatPrioritiesReset: t.procedure
    .output(z.object({ reset: z.boolean().exactOptional(), success: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatPrioritiesReset: t.procedure
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatTags: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        text: z.string().exactOptional(),
        department: z.string().exactOptional(),
        viewAll: z.boolean().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        tags: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              numDepartments: z.int().exactOptional(),
              departments: z.array(z.string()).exactOptional(),
              _updatedAt: z.string().exactOptional(),
              description: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatTagsTagId: t.procedure
    .input(z.object({ tagId: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        numDepartments: z.int().exactOptional(),
        departments: z.array(z.string()).exactOptional(),
        _updatedAt: z.string().exactOptional(),
        description: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatTagsDelete: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description: 'Enter the tag ID that you want to delete.',
            examples: ['682223ba30c9c71254e46012'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatTagsSave: t.procedure
    .input(
      z.object({
        tagData: z.object({
          name: z
            .string()
            .meta({ description: 'Enter a name for the tag.', examples: ['Support'] })
            .exactOptional(),
          description: z
            .string()
            .meta({
              description: "Enter the tag's description.",
              examples: ['Tag for support team'],
            })
            .exactOptional(),
        }),
        tagDepartments: z
          .array(z.string().meta({ examples: ['["68304887113ac52640bc1ca6"]'] }))
          .meta({ description: 'Enter the department IDs that can use this tag.' })
          .exactOptional(),
        _id: z
          .string()
          .meta({
            description: 'Use this parameter to update an existing tag.',
            examples: ['69536b596ff48667974be868'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        numDepartments: z.int().exactOptional(),
        departments: z.array(z.string()).exactOptional(),
        _id: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatUnits: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        units: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              visibility: z.string().exactOptional(),
              type: z.string().exactOptional(),
              numMonitors: z.int().exactOptional(),
              numDepartments: z.int().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatUnits: t.procedure
    .input(
      z.object({
        unitData: z
          .object({
            name: z
              .string()
              .meta({
                description: 'The name of the unit that you are creating.',
                examples: ['unitxx2'],
              }),
            visibility: z
              .string()
              .meta({
                description: 'The visibility of the unit. For example, `public` or `private`.',
              }),
          })
          .meta({ description: 'The object containing the unit information.' }),
        unitMonitors: z
          .array(
            z.object({
              monitorId: z
                .string()
                .meta({
                  description: 'The monitor ID that you want to add to the unit.',
                  examples: ['GT67Tv6x5p5y5xZWN'],
                }),
              username: z
                .string()
                .meta({ description: 'The user name of the monitor.', examples: ['testerio'] }),
            }),
          )
          .meta({ description: 'The object containing the unit monitors information.' }),
        unitDepartments: z
          .array(
            z.object({
              departmentId: z
                .string()
                .meta({
                  description: 'The department ID that you want to add to the unit.',
                  examples: ['CgM4vfNNtj8t4QEMd'],
                }),
            }),
          )
          .meta({ description: 'The object containing the department information.' }),
      }),
    )
    .output(
      z.object({
        name: z.string().exactOptional(),
        visibility: z.string().exactOptional(),
        type: z.string().exactOptional(),
        numMonitors: z.int().exactOptional(),
        numDepartments: z.int().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _id: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatUnitsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        visibility: z.string().exactOptional(),
        type: z.string().exactOptional(),
        numMonitors: z.int().exactOptional(),
        numDepartments: z.int().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatUnitsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        unitData: z
          .object({
            name: z.string().meta({ description: 'The name of the unit that you are creating.' }),
            visibility: z
              .string()
              .meta({
                description: 'The visibility of the unit. For example, `public` or `private`.',
              }),
          })
          .meta({ description: 'The object containing the unit data.' }),
        unitMonitors: z
          .array(
            z.object({
              monitorId: z
                .string()
                .meta({ description: 'The monitor ID that you want to add to the unit.' }),
              username: z.string().meta({ description: 'The user name of the monitor.' }),
            }),
          )
          .meta({ description: 'The object containing the unit monitors information.' }),
        unitDepartments: z
          .array(
            z.object({
              departmentId: z
                .string()
                .meta({ description: 'The department ID that you want to add to the unit.' }),
            }),
          )
          .meta({ description: 'The object containing the department information.' }),
      }),
    )
    .output(
      z.object({
        name: z.string().exactOptional(),
        visibility: z.string().exactOptional(),
        type: z.string().exactOptional(),
        numMonitors: z.int().exactOptional(),
        numDepartments: z.int().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _id: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatUnitsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatUnitsUnitIdMonitors: t.procedure
    .input(z.object({ unitId: z.string() }))
    .output(
      z.object({
        monitors: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              monitorId: z.string().exactOptional(),
              unitId: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatUnitsUnitIdDepartmentsAvailable: t.procedure
    .input(
      z.object({
        unitId: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        text: z.string().exactOptional(),
        onlyMyDepartments: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              description: z.string().exactOptional(),
              showOnRegistration: z.boolean().exactOptional(),
              showOnOfflineForm: z.boolean().exactOptional(),
              requestTagBeforeClosingChat: z.boolean().exactOptional(),
              email: z.string().exactOptional(),
              chatClosingTags: z.array(z.object({})).exactOptional(),
              offlineMessageChannelName: z.string().exactOptional(),
              abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
              waitingQueueMessage: z.string().exactOptional(),
              departmentsAllowedToForward: z.array(z.object({})).exactOptional(),
              fallbackForwardDepartment: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              numAgents: z.int().exactOptional(),
              type: z.string().exactOptional(),
              ancestors: z.array(z.string()).exactOptional(),
              parentId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatUnitsUnitIdDepartments: t.procedure
    .input(
      z.object({
        unitId: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              description: z.string().exactOptional(),
              showOnRegistration: z.boolean().exactOptional(),
              showOnOfflineForm: z.boolean().exactOptional(),
              requestTagBeforeClosingChat: z.boolean().exactOptional(),
              email: z.string().exactOptional(),
              chatClosingTags: z.array(z.string()).exactOptional(),
              offlineMessageChannelName: z.string().exactOptional(),
              maxNumberSimultaneousChat: z.string().exactOptional(),
              visitorInactivityTimeoutInSeconds: z.string().exactOptional(),
              abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
              waitingQueueMessage: z.string().exactOptional(),
              departmentsAllowedToForward: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              numAgents: z.int().exactOptional(),
              ancestors: z.array(z.string()).exactOptional(),
              parentId: z.string().exactOptional(),
              fallbackForwardDepartment: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsConversationsByStatus: t.procedure
    .input(z.object({ start: z.string(), end: z.string() }))
    .output(
      z.object({
        total: z.int().exactOptional(),
        data: z
          .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsConversationsByDepartment: t.procedure
    .input(z.object({ start: z.string(), end: z.string(), sort: z.any().exactOptional() }))
    .output(
      z.object({
        total: z.int().exactOptional(),
        data: z
          .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
          .exactOptional(),
        unspecified: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsConversationsByTags: t.procedure
    .input(z.object({ start: z.string(), end: z.string() }))
    .output(
      z.object({
        total: z.int().exactOptional(),
        data: z
          .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
          .exactOptional(),
        unspecified: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsConversationsByAgent: t.procedure
    .input(z.object({ start: z.string(), end: z.string() }))
    .output(
      z.object({
        total: z.int().exactOptional(),
        data: z
          .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
          .exactOptional(),
        unspecified: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsConversationsBySource: t.procedure
    .input(
      z.object({
        start: z.string().meta({ examples: ['2025-06-01'] }),
        end: z.string().meta({ examples: ['2025-12-01'] }),
      }),
    )
    .output(
      z.object({
        total: z.int().exactOptional(),
        data: z
          .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatSla: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        sla: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              description: z.string().exactOptional(),
              dueTimeInMinutes: z.int().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatSla: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the SLA policy.' }),
        description: z.string().meta({ description: 'The SLA description.' }),
        dueTimeInMinutes: z.int().meta({ description: 'The SLA due time.' }),
      }),
    )
    .output(
      z.object({
        sla: z
          .object({
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            dueTimeInMinutes: z.int().exactOptional(),
            _id: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatSlaSlaId: t.procedure
    .input(z.object({ slaId: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        dueTimeInMinutes: z.int().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LivechatSlaSlaId: t.procedure
    .input(z.object({ slaId: z.string() }))
    .output(
      z.object({
        sla: z
          .object({
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            dueTimeInMinutes: z.int().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            _id: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatSlaSlaId: t.procedure
    .input(z.object({ slaId: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatVisitor: t.procedure
    .input(
      z.object({
        visitor: z
          .object({
            name: z.string().meta({ description: "The visitor's name." }).exactOptional(),
            email: z.string().meta({ description: "The visitor's email." }).exactOptional(),
            department: z
              .string()
              .meta({ description: 'The department that the visitor wants to register to.' })
              .exactOptional(),
            token: z
              .string()
              .meta({ description: 'Enter a random unique string as the visitor token.' }),
            phone: z.string().meta({ description: "The visitor's phone number." }).exactOptional(),
            username: z.string().meta({ description: "The agent's username." }).exactOptional(),
            customFields: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ examples: ['address'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: ['Rocket.Chat street'] })
                    .exactOptional(),
                  overwrite: z.boolean().exactOptional(),
                }),
              )
              .meta({
                description:
                  'Enter the custom field key, value, and whether you want to overwrite this information.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Enter the body parameters in the `visitor` object.' }),
      }),
    )
    .output(
      z.object({
        visitor: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            status: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            name: z.string().exactOptional(),
            phone: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
            token: z.string().exactOptional(),
            visitorEmails: z
              .array(z.object({ address: z.string().exactOptional() }))
              .exactOptional(),
            department: z.string().exactOptional(),
            externalIds: z
              .array(
                z.object({
                  appId: z
                    .string()
                    .meta({
                      description: 'ID of the omnichannel app that registered this identifier.',
                    })
                    .exactOptional(),
                  entityId: z
                    .string()
                    .meta({ description: 'External identifier value (e.g. Meta BSUID).' })
                    .exactOptional(),
                  metadata: z
                    .any()
                    .meta({
                      description: 'Optional app-specific metadata (e.g. WhatsApp username).',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorToken: t.procedure
    .input(z.object({ token: z.string() }))
    .output(
      z.object({
        visitor: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            token: z.string().exactOptional(),
            phone: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
            visitorEmails: z
              .array(z.object({ address: z.string().exactOptional() }))
              .exactOptional(),
            name: z.string().exactOptional(),
            livechatData: z.object({ address: z.string().exactOptional() }).exactOptional(),
            externalIds: z
              .array(
                z.object({
                  appId: z
                    .string()
                    .meta({
                      description: 'ID of the omnichannel app that registered this identifier.',
                    })
                    .exactOptional(),
                  entityId: z
                    .string()
                    .meta({ description: 'External identifier value (e.g. Meta BSUID).' })
                    .exactOptional(),
                  metadata: z
                    .any()
                    .meta({
                      description: 'Optional app-specific metadata (e.g. WhatsApp username).',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatVisitorToken: t.procedure
    .input(z.object({ token: z.string() }))
    .output(
      z.object({
        visitor: z
          .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorsInfo: t.procedure
    .input(z.object({ visitorId: z.string() }))
    .output(
      z.object({
        visitor: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            status: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            name: z.string().exactOptional(),
            phone: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
            visitorEmails: z
              .array(z.object({ address: z.string().exactOptional() }))
              .exactOptional(),
            department: z.string().exactOptional(),
            externalIds: z
              .array(
                z.object({
                  appId: z
                    .string()
                    .meta({
                      description: 'ID of the omnichannel app that registered this identifier.',
                    })
                    .exactOptional(),
                  entityId: z
                    .string()
                    .meta({ description: 'External identifier value (e.g. Meta BSUID).' })
                    .exactOptional(),
                  metadata: z
                    .any()
                    .meta({
                      description: 'Optional app-specific metadata (e.g. WhatsApp username).',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorTokenRoom: t.procedure
    .input(z.object({ token: z.string() }))
    .output(
      z.object({
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              t: z.string().exactOptional(),
              cl: z.boolean().exactOptional(),
              servedBy: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorsSearch: t.procedure
    .input(
      z.object({
        term: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        visitors: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
              visitorEmails: z
                .array(z.object({ address: z.string().exactOptional() }))
                .exactOptional(),
              lastChat: z
                .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorsPagesVisitedRoomId: t.procedure
    .input(z.object({ roomId: z.string() }))
    .output(
      z.object({
        pages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              t: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              groupable: z.boolean().exactOptional(),
              navigation: z
                .object({
                  page: z
                    .object({
                      change: z.string().exactOptional(),
                      title: z.string().exactOptional(),
                      location: z.object({ href: z.string().exactOptional() }).exactOptional(),
                    })
                    .exactOptional(),
                  token: z.string().exactOptional(),
                })
                .exactOptional(),
              expireAt: z.int().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              rid: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorId: t.procedure
    .input(
      z.object({
        roomId: z.string(),
        visitorId: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        history: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              lm: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              t: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              departmentId: z.string().exactOptional(),
              v: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                  lastMessageTs: z.string().exactOptional(),
                })
                .exactOptional(),
              cl: z.boolean().exactOptional(),
              open: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              departmentAncestors: z.array(z.string()).exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  alias: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  unread: z.boolean().exactOptional(),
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
                  newRoom: z.boolean().exactOptional(),
                  showConnecting: z.boolean().exactOptional(),
                })
                .exactOptional(),
              metrics: z
                .object({
                  reaction: z
                    .object({
                      fd: z.string().exactOptional(),
                      ft: z.number().exactOptional(),
                      tt: z.number().exactOptional(),
                    })
                    .exactOptional(),
                  response: z
                    .object({
                      avg: z.number().exactOptional(),
                      fd: z.string().exactOptional(),
                      ft: z.number().exactOptional(),
                      total: z.int().exactOptional(),
                      tt: z.number().exactOptional(),
                    })
                    .exactOptional(),
                  v: z.object({ lq: z.string().exactOptional() }).exactOptional(),
                })
                .exactOptional(),
              waitingResponse: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorId: t.procedure
    .input(
      z.object({
        roomId: z.string(),
        visitorId: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        searchText: z.string().exactOptional(),
        closedChatsOnly: z.string().exactOptional(),
        servedChatsOnly: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        history: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              fname: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              v: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                  lastMessageTs: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorsAutocomplete: t.procedure
    .input(z.object({ selector: z.string() }))
    .output(
      z.object({
        items: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
              custom_name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatVisitorStatus: t.procedure
    .input(
      z.object({
        token: z
          .string()
          .meta({ description: 'The visitor token.', examples: ['54fc5544030bcecda0533'] }),
        status: z
          .string()
          .meta({
            description: "The visitor's new status. Use `online`, `away`, `busy`, or `offline`.",
            examples: ['busy'],
          }),
      }),
    )
    .output(
      z.object({
        token: z.string().exactOptional(),
        status: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CannedResponses: t.procedure
    .input(
      z.object({
        shortcut: z.string().exactOptional(),
        text: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        departmentId: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        createdBy: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        cannedResponses: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              shortcut: z.string().exactOptional(),
              text: z.string().exactOptional(),
              scope: z.string().exactOptional(),
              createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              _createdAt: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              tags: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CannedResponses: t.procedure
    .input(
      z.object({
        shortcut: z.string().meta({ description: 'The shortcut to trigger the message snippet.' }),
        text: z.string().meta({ description: 'The message snippet.' }),
        scope: z
          .string()
          .meta({
            description:
              'The scope of the canned response. It can either be global, user or department.',
          }),
        tags: z
          .array(z.string())
          .meta({ description: 'The tags for your canned response.' })
          .exactOptional(),
        departmentId: z
          .string()
          .meta({
            description:
              'The departmentId where the canned response belongs to. It is required if the scope is department.',
          })
          .exactOptional(),
        _id: z.string().meta({ description: "The canned response's ID." }).exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CannedResponsesGet: t.procedure
    .output(
      z.object({
        responses: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              shortcut: z.string().exactOptional(),
              text: z.string().exactOptional(),
              scope: z.string().exactOptional(),
              departmentId: z.string().exactOptional(),
              createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              _createdAt: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CannedResponsesId: t.procedure
    .input(z.object({ _id: z.string() }))
    .output(
      z.object({
        cannedResponse: z
          .object({
            _id: z.string().exactOptional(),
            shortcut: z.string().exactOptional(),
            text: z.string().exactOptional(),
            scope: z.string().exactOptional(),
            userId: z.string().exactOptional(),
            createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _createdAt: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CannedResponsesId: t.procedure
    .input(z.object({ _id: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatMessage: t.procedure
    .input(
      z.object({
        token: z
          .string()
          .meta({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] }),
        rid: z.string().meta({ description: 'The room ID.', examples: ['zRAeTszXor8CCPceB'] }),
        msg: z
          .string()
          .meta({ description: 'The message to send to the visitor.', examples: ['Hello World!'] }),
        _id: z
          .string()
          .meta({
            description:
              'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
            examples: ['abcdje928390'],
          })
          .exactOptional(),
        agent: z
          .object({ agentId: z.string().exactOptional(), username: z.string().exactOptional() })
          .meta({
            description:
              'Enter the ID and the username of the agent to whom you want to send the message.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            token: z.string().exactOptional(),
            alias: z.string().exactOptional(),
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
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatMessages: t.procedure
    .input(
      z.object({
        visitor: z
          .object({ token: z.string().exactOptional() })
          .meta({ description: 'The vistor token.' }),
        messages: z
          .array(z.object({ msg: z.string().exactOptional() }))
          .meta({ description: 'The array of messages.' }),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              username: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatMessageId: t.procedure
    .input(z.object({ _id: z.string(), token: z.string(), rid: z.string() }))
    .output(
      z.object({
        message: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            token: z.string().exactOptional(),
            alias: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            unread: z.boolean().exactOptional(),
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
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LivechatMessageId: t.procedure
    .input(
      z.object({
        _id: z.string(),
        token: z
          .string()
          .meta({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] })
          .exactOptional(),
        rid: z
          .string()
          .meta({ description: 'The room ID.', examples: ['zRAeTszXor8CCPceB'] })
          .exactOptional(),
        msg: z
          .string()
          .meta({
            description: 'The updated message that you want to send.',
            examples: ['editing a livechat message...'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z
          .object({
            _id: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            ls: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatMessageId: t.procedure
    .input(
      z.object({
        _id: z.string(),
        token: z.string().meta({ description: 'The visitor token.' }),
        rid: z.string().meta({ description: 'The room ID.' }),
      }),
    )
    .output(
      z.object({
        message: z
          .object({ _id: z.string().exactOptional(), ls: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatMessagesHistoryRid: t.procedure
    .input(
      z.object({
        rid: z.string(),
        token: z.string(),
        ls: z.any().exactOptional(),
        end: z.any().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              token: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              ls: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              _updatedAt: z.string().exactOptional(),
              editedAt: z.string().exactOptional(),
              editedBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatOfflineMessage: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'Message name.' }),
        email: z.string().meta({ description: 'The visitor email.' }),
        message: z.string().meta({ description: 'Message text.' }),
        department: z.string().meta({ description: 'The department name.' }),
        host: z.string().meta({ description: 'The username of the agent.' }),
      }),
    )
    .output(z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatRidMessages: t.procedure
    .input(
      z.object({
        rid: z.string(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        searchTerm: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              groupable: z.boolean().exactOptional(),
              file: z
                .object({
                  _id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  type: z.string().exactOptional(),
                  size: z.int().exactOptional(),
                  format: z.string().exactOptional(),
                })
                .exactOptional(),
              files: z
                .array(
                  z.object({
                    _id: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                    type: z.string().exactOptional(),
                    size: z.int().exactOptional(),
                    format: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              attachments: z
                .array(
                  z.object({
                    title: z.string().exactOptional(),
                    title_link: z.string().exactOptional(),
                    title_link_download: z.boolean().exactOptional(),
                    image_dimensions: z
                      .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                      .exactOptional(),
                    image_preview: z.string().exactOptional(),
                    image_url: z.string().exactOptional(),
                    image_type: z.string().exactOptional(),
                    image_size: z.int().exactOptional(),
                    type: z.string().exactOptional(),
                    description: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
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
              token: z.string().exactOptional(),
              alias: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelIntegrations: t.procedure
    .input(
      z.object({
        LivechatWebhookUrl: z
          .string()
          .meta({ description: 'The destination webhook URL where the data will be sent.' })
          .exactOptional(),
        LivechatSecretToken: z
          .string()
          .meta({ description: 'A secret token that can be used to verify the webhook.' })
          .exactOptional(),
        LivechatHttpTimeout: z
          .int()
          .meta({ description: 'The request timeout value' })
          .exactOptional(),
        LivechatWebhookOnStart: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time a new chat starts.',
          })
          .exactOptional(),
        LivechatWebhookOnClose: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time a chat is closed.',
          })
          .exactOptional(),
        LivechatWebhookOnChatTaken: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time a chat is taken.',
          })
          .exactOptional(),
        LivechatWebhookOnChatQueued: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time a chat is queued.',
          })
          .exactOptional(),
        LivechatWebhookOnForward: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time a chat is forwarded.',
          })
          .exactOptional(),
        LivechatWebhookOnOfflineMsg: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time offline messages are sent.',
          })
          .exactOptional(),
        LivechatWebhookOnVisitorMessage: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time a visitor sends a message.',
          })
          .exactOptional(),
        LivechatWebhookOnAgentMessage: z
          .boolean()
          .meta({
            description:
              'When set to true, data is sent to the configured webhook URL each time an agent sends a message.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatWebhookTest: t.procedure
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
