import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphActionResultPartSchema,
  MicrosoftGraphChatCollectionResponseSchema,
  MicrosoftGraphChatMessageCollectionResponseSchema,
  MicrosoftGraphChatMessageHostedContentCollectionResponseSchema,
  MicrosoftGraphChatMessageHostedContentSchema,
  MicrosoftGraphChatMessageInfoSchema,
  MicrosoftGraphChatMessageSchema,
  MicrosoftGraphChatSchema,
  MicrosoftGraphConversationMemberCollectionResponseSchema,
  MicrosoftGraphConversationMemberSchema,
  MicrosoftGraphItemBodySchema,
  MicrosoftGraphKeyValuePairSchema,
  MicrosoftGraphPinnedChatMessageInfoCollectionResponseSchema,
  MicrosoftGraphPinnedChatMessageInfoSchema,
  MicrosoftGraphTeamsAppDefinitionSchema,
  MicrosoftGraphTeamsAppInstallationCollectionResponseSchema,
  MicrosoftGraphTeamsAppInstallationSchema,
  MicrosoftGraphTeamsAppSchema,
  MicrosoftGraphTeamsTabCollectionResponseSchema,
  MicrosoftGraphTeamsTabSchema,
  MicrosoftGraphTeamworkActivityTopicSchema,
  MicrosoftGraphTeamworkNotificationRecipientSchema,
  MicrosoftGraphTeamworkUserIdentitySchema,
} from '../components'

const t = initTRPC.create()

export const chatsRouter = t.router({
  getChats: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'chatType',
                'chatType desc',
                'createdDateTime',
                'createdDateTime desc',
                'lastUpdatedDateTime',
                'lastUpdatedDateTime desc',
                'onlineMeetingInfo',
                'onlineMeetingInfo desc',
                'tenantId',
                'tenantId desc',
                'topic',
                'topic desc',
                'viewpoint',
                'viewpoint desc',
                'webUrl',
                'webUrl desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'chatType',
                'createdDateTime',
                'lastUpdatedDateTime',
                'onlineMeetingInfo',
                'tenantId',
                'topic',
                'viewpoint',
                'webUrl',
                'installedApps',
                'lastMessagePreview',
                'members',
                'messages',
                'pinnedMessages',
                'tabs',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'installedApps',
                'lastMessagePreview',
                'members',
                'messages',
                'pinnedMessages',
                'tabs',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphChatCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChats: t.procedure
    .input(MicrosoftGraphChatSchema)
    .output(MicrosoftGraphChatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsMicrosoftGraphGetAllMessages: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'attachments',
                'body',
                'channelIdentity',
                'chatId',
                'createdDateTime',
                'deletedDateTime',
                'etag',
                'eventDetail',
                'from',
                'importance',
                'lastEditedDateTime',
                'lastModifiedDateTime',
                'locale',
                'mentions',
                'messageType',
                'policyViolation',
                'reactions',
                'replyToId',
                'subject',
                'summary',
                'webUrl',
                'hostedContents',
                'replies',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'attachments',
                'attachments desc',
                'body',
                'body desc',
                'channelIdentity',
                'channelIdentity desc',
                'chatId',
                'chatId desc',
                'createdDateTime',
                'createdDateTime desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'etag',
                'etag desc',
                'eventDetail',
                'eventDetail desc',
                'from',
                'from desc',
                'importance',
                'importance desc',
                'lastEditedDateTime',
                'lastEditedDateTime desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'locale',
                'locale desc',
                'mentions',
                'mentions desc',
                'messageType',
                'messageType desc',
                'policyViolation',
                'policyViolation desc',
                'reactions',
                'reactions desc',
                'replyToId',
                'replyToId desc',
                'subject',
                'subject desc',
                'summary',
                'summary desc',
                'webUrl',
                'webUrl desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphChatMessageSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'chatType',
                'createdDateTime',
                'lastUpdatedDateTime',
                'onlineMeetingInfo',
                'tenantId',
                'topic',
                'viewpoint',
                'webUrl',
                'installedApps',
                'lastMessagePreview',
                'members',
                'messages',
                'pinnedMessages',
                'tabs',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'installedApps',
                'lastMessagePreview',
                'members',
                'messages',
                'pinnedMessages',
                'tabs',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatId: t.procedure.input(v.object({ 'chat-id': v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchChatsChatId: t.procedure
    .input(v.object({ 'chat-id': v.string(), body: MicrosoftGraphChatSchema }))
    .output(MicrosoftGraphChatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledApps: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'teamsApp', 'teamsAppDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'teamsApp', 'teamsAppDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdInstalledApps: t.procedure
    .input(v.object({ 'chat-id': v.string(), body: MicrosoftGraphTeamsAppInstallationSchema }))
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsCount: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'teamsAppInstallation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'teamsApp', 'teamsAppDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'teamsApp', 'teamsAppDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(v.object({ 'chat-id': v.string(), 'teamsAppInstallation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'teamsAppInstallation-id': v.string(),
        body: MicrosoftGraphTeamsAppInstallationSchema,
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade: t.procedure
    .input(v.object({ 'chat-id': v.string(), 'teamsAppInstallation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsApp: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'teamsAppInstallation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'distributionMethod',
                'externalId',
                'appDefinitions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appDefinitions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'teamsAppInstallation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdBy',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'publishingState',
                'shortDescription',
                'teamsAppId',
                'version',
                'bot',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'bot'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdLastMessagePreview: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'body',
                'createdDateTime',
                'eventDetail',
                'from',
                'isDeleted',
                'messageType',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdLastMessagePreview: t.procedure
    .input(v.object({ 'chat-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdLastMessagePreview: t.procedure
    .input(v.object({ 'chat-id': v.string(), body: MicrosoftGraphChatMessageInfoSchema }))
    .output(MicrosoftGraphChatMessageInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMembers: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'roles',
                'roles desc',
                'visibleHistoryStartDateTime',
                'visibleHistoryStartDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMembers: t.procedure
    .input(v.object({ 'chat-id': v.string(), body: MicrosoftGraphConversationMemberSchema }))
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMembersCount: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMembersMicrosoftGraphAdd: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        values: v.optional(
          v.array(v.union([MicrosoftGraphConversationMemberSchema, v.nullable(v.object({}))])),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([MicrosoftGraphActionResultPartSchema, v.nullable(v.object({}))]),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMembersConversationMemberId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'conversationMember-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdMembersConversationMemberId: t.procedure
    .input(v.object({ 'chat-id': v.string(), 'conversationMember-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMembersConversationMemberId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'conversationMember-id': v.string(),
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessages: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'attachments',
                'attachments desc',
                'body',
                'body desc',
                'channelIdentity',
                'channelIdentity desc',
                'chatId',
                'chatId desc',
                'createdDateTime',
                'createdDateTime desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'etag',
                'etag desc',
                'eventDetail',
                'eventDetail desc',
                'from',
                'from desc',
                'importance',
                'importance desc',
                'lastEditedDateTime',
                'lastEditedDateTime desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'locale',
                'locale desc',
                'mentions',
                'mentions desc',
                'messageType',
                'messageType desc',
                'policyViolation',
                'policyViolation desc',
                'reactions',
                'reactions desc',
                'replyToId',
                'replyToId desc',
                'subject',
                'subject desc',
                'summary',
                'summary desc',
                'webUrl',
                'webUrl desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'attachments',
                'body',
                'channelIdentity',
                'chatId',
                'createdDateTime',
                'deletedDateTime',
                'etag',
                'eventDetail',
                'from',
                'importance',
                'lastEditedDateTime',
                'lastModifiedDateTime',
                'locale',
                'mentions',
                'messageType',
                'policyViolation',
                'reactions',
                'replyToId',
                'subject',
                'summary',
                'webUrl',
                'hostedContents',
                'replies',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessages: t.procedure
    .input(v.object({ 'chat-id': v.string(), body: MicrosoftGraphChatMessageSchema }))
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesCount: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesMicrosoftGraphDelta: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'attachments',
                'body',
                'channelIdentity',
                'chatId',
                'createdDateTime',
                'deletedDateTime',
                'etag',
                'eventDetail',
                'from',
                'importance',
                'lastEditedDateTime',
                'lastModifiedDateTime',
                'locale',
                'mentions',
                'messageType',
                'policyViolation',
                'reactions',
                'replyToId',
                'subject',
                'summary',
                'webUrl',
                'hostedContents',
                'replies',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'attachments',
                'attachments desc',
                'body',
                'body desc',
                'channelIdentity',
                'channelIdentity desc',
                'chatId',
                'chatId desc',
                'createdDateTime',
                'createdDateTime desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'etag',
                'etag desc',
                'eventDetail',
                'eventDetail desc',
                'from',
                'from desc',
                'importance',
                'importance desc',
                'lastEditedDateTime',
                'lastEditedDateTime desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'locale',
                'locale desc',
                'mentions',
                'mentions desc',
                'messageType',
                'messageType desc',
                'policyViolation',
                'policyViolation desc',
                'reactions',
                'reactions desc',
                'replyToId',
                'replyToId desc',
                'subject',
                'subject desc',
                'summary',
                'summary desc',
                'webUrl',
                'webUrl desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseDeltaFunctionResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphChatMessageSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'attachments',
                'body',
                'channelIdentity',
                'chatId',
                'createdDateTime',
                'deletedDateTime',
                'etag',
                'eventDetail',
                'from',
                'importance',
                'lastEditedDateTime',
                'lastModifiedDateTime',
                'locale',
                'mentions',
                'messageType',
                'policyViolation',
                'reactions',
                'replyToId',
                'subject',
                'summary',
                'webUrl',
                'hostedContents',
                'replies',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdMessagesChatMessageId: t.procedure
    .input(v.object({ 'chat-id': v.string(), 'chatMessage-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMessagesChatMessageId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'contentBytes',
                'contentBytes desc',
                'contentType',
                'contentType desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdHostedContentsCount: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessageHostedContent-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessageHostedContent-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessageHostedContent-id': v.string(),
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdMicrosoftGraphSoftDelete: t.procedure
    .input(v.object({ 'chat-id': v.string(), 'chatMessage-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete: t.procedure
    .input(v.object({ 'chat-id': v.string(), 'chatMessage-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdReplies: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'attachments',
                'attachments desc',
                'body',
                'body desc',
                'channelIdentity',
                'channelIdentity desc',
                'chatId',
                'chatId desc',
                'createdDateTime',
                'createdDateTime desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'etag',
                'etag desc',
                'eventDetail',
                'eventDetail desc',
                'from',
                'from desc',
                'importance',
                'importance desc',
                'lastEditedDateTime',
                'lastEditedDateTime desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'locale',
                'locale desc',
                'mentions',
                'mentions desc',
                'messageType',
                'messageType desc',
                'policyViolation',
                'policyViolation desc',
                'reactions',
                'reactions desc',
                'replyToId',
                'replyToId desc',
                'subject',
                'subject desc',
                'summary',
                'summary desc',
                'webUrl',
                'webUrl desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'attachments',
                'body',
                'channelIdentity',
                'chatId',
                'createdDateTime',
                'deletedDateTime',
                'etag',
                'eventDetail',
                'from',
                'importance',
                'lastEditedDateTime',
                'lastModifiedDateTime',
                'locale',
                'mentions',
                'messageType',
                'policyViolation',
                'reactions',
                'replyToId',
                'subject',
                'summary',
                'webUrl',
                'hostedContents',
                'replies',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdReplies: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesCount: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesMicrosoftGraphDelta: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'attachments',
                'body',
                'channelIdentity',
                'chatId',
                'createdDateTime',
                'deletedDateTime',
                'etag',
                'eventDetail',
                'from',
                'importance',
                'lastEditedDateTime',
                'lastModifiedDateTime',
                'locale',
                'mentions',
                'messageType',
                'policyViolation',
                'reactions',
                'replyToId',
                'subject',
                'summary',
                'webUrl',
                'hostedContents',
                'replies',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'attachments',
                'attachments desc',
                'body',
                'body desc',
                'channelIdentity',
                'channelIdentity desc',
                'chatId',
                'chatId desc',
                'createdDateTime',
                'createdDateTime desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'etag',
                'etag desc',
                'eventDetail',
                'eventDetail desc',
                'from',
                'from desc',
                'importance',
                'importance desc',
                'lastEditedDateTime',
                'lastEditedDateTime desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'locale',
                'locale desc',
                'mentions',
                'mentions desc',
                'messageType',
                'messageType desc',
                'policyViolation',
                'policyViolation desc',
                'reactions',
                'reactions desc',
                'replyToId',
                'replyToId desc',
                'subject',
                'subject desc',
                'summary',
                'summary desc',
                'webUrl',
                'webUrl desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseDeltaFunctionResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphChatMessageSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'attachments',
                'body',
                'channelIdentity',
                'chatId',
                'createdDateTime',
                'deletedDateTime',
                'etag',
                'eventDetail',
                'from',
                'importance',
                'lastEditedDateTime',
                'lastModifiedDateTime',
                'locale',
                'mentions',
                'messageType',
                'policyViolation',
                'reactions',
                'replyToId',
                'subject',
                'summary',
                'webUrl',
                'hostedContents',
                'replies',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'contentBytes',
                'contentBytes desc',
                'contentType',
                'contentType desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'chat-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
          'chatMessageHostedContent-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'chat-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
          'chatMessageHostedContent-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'chat-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
          'chatMessageHostedContent-id': v.string(),
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphHideForUser: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        user: v.optional(
          v.union([MicrosoftGraphTeamworkUserIdentitySchema, v.nullable(v.object({}))]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphMarkChatReadForUser: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        user: v.optional(
          v.union([MicrosoftGraphTeamworkUserIdentitySchema, v.nullable(v.object({}))]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphMarkChatUnreadForUser: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        lastMessageReadDateTime: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
              ),
            ),
          ),
        ),
        user: v.optional(
          v.union([MicrosoftGraphTeamworkUserIdentitySchema, v.nullable(v.object({}))]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphSendActivityNotification: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        activityType: v.optional(v.nullable(v.string())),
        chainId: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        previewText: v.optional(v.union([MicrosoftGraphItemBodySchema, v.nullable(v.object({}))])),
        recipient: v.optional(
          v.union([MicrosoftGraphTeamworkNotificationRecipientSchema, v.nullable(v.object({}))]),
        ),
        templateParameters: v.optional(
          v.array(v.union([MicrosoftGraphKeyValuePairSchema, v.nullable(v.object({}))])),
        ),
        topic: v.optional(
          v.union([MicrosoftGraphTeamworkActivityTopicSchema, v.nullable(v.object({}))]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphUnhideForUser: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        user: v.optional(
          v.union([MicrosoftGraphTeamworkUserIdentitySchema, v.nullable(v.object({}))]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessages: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'message'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'message'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPinnedChatMessageInfoCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdPinnedMessages: t.procedure
    .input(v.object({ 'chat-id': v.string(), body: MicrosoftGraphPinnedChatMessageInfoSchema }))
    .output(MicrosoftGraphPinnedChatMessageInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessagesCount: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessagesPinnedChatMessageInfoId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'pinnedChatMessageInfo-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'message'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'message'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPinnedChatMessageInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdPinnedMessagesPinnedChatMessageInfoId: t.procedure
    .input(v.object({ 'chat-id': v.string(), 'pinnedChatMessageInfo-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdPinnedMessagesPinnedChatMessageInfoId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'pinnedChatMessageInfo-id': v.string(),
        body: MicrosoftGraphPinnedChatMessageInfoSchema,
      }),
    )
    .output(MicrosoftGraphPinnedChatMessageInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessagesPinnedChatMessageInfoIdMessage: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'pinnedChatMessageInfo-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'attachments',
                'body',
                'channelIdentity',
                'chatId',
                'createdDateTime',
                'deletedDateTime',
                'etag',
                'eventDetail',
                'from',
                'importance',
                'lastEditedDateTime',
                'lastModifiedDateTime',
                'locale',
                'mentions',
                'messageType',
                'policyViolation',
                'reactions',
                'replyToId',
                'subject',
                'summary',
                'webUrl',
                'hostedContents',
                'replies',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabs: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'configuration',
                'configuration desc',
                'displayName',
                'displayName desc',
                'webUrl',
                'webUrl desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'teamsApp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsTabCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdTabs: t.procedure
    .input(v.object({ 'chat-id': v.string(), body: MicrosoftGraphTeamsTabSchema }))
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabsCount: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabsTeamsTabId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'teamsTab-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'teamsApp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdTabsTeamsTabId: t.procedure
    .input(v.object({ 'chat-id': v.string(), 'teamsTab-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdTabsTeamsTabId: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'teamsTab-id': v.string(),
        body: MicrosoftGraphTeamsTabSchema,
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabsTeamsTabIdTeamsApp: t.procedure
    .input(
      v.object({
        'chat-id': v.string(),
        'teamsTab-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'distributionMethod',
                'externalId',
                'appDefinitions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appDefinitions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
