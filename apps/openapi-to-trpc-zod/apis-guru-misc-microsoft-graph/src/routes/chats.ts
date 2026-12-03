import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'installedApps',
              'lastMessagePreview',
              'members',
              'messages',
              'pinnedMessages',
              'tabs',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsMicrosoftGraphGetAllMessages: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphChatMessageSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'installedApps',
              'lastMessagePreview',
              'members',
              'messages',
              'pinnedMessages',
              'tabs',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatId: t.procedure.input(z.object({ 'chat-id': z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchChatsChatId: t.procedure
    .input(z.object({ 'chat-id': z.string(), body: MicrosoftGraphChatSchema }))
    .output(MicrosoftGraphChatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledApps: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'teamsApp', 'teamsAppDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'teamsApp', 'teamsAppDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdInstalledApps: t.procedure
    .input(z.object({ 'chat-id': z.string(), body: MicrosoftGraphTeamsAppInstallationSchema }))
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsCount: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'teamsAppInstallation-id': z.string(),
        $select: z
          .array(z.enum(['id', 'teamsApp', 'teamsAppDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'teamsApp', 'teamsAppDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(z.object({ 'chat-id': z.string(), 'teamsAppInstallation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'teamsAppInstallation-id': z.string(),
        body: MicrosoftGraphTeamsAppInstallationSchema,
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade: t.procedure
    .input(z.object({ 'chat-id': z.string(), 'teamsAppInstallation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsApp: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'teamsAppInstallation-id': z.string(),
        $select: z
          .array(
            z.enum(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appDefinitions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'teamsAppInstallation-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'bot']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdLastMessagePreview: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'body',
              'createdDateTime',
              'eventDetail',
              'from',
              'isDeleted',
              'messageType',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdLastMessagePreview: t.procedure
    .input(z.object({ 'chat-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdLastMessagePreview: t.procedure
    .input(z.object({ 'chat-id': z.string(), body: MicrosoftGraphChatMessageInfoSchema }))
    .output(MicrosoftGraphChatMessageInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMembers: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'displayName',
              'displayName desc',
              'roles',
              'roles desc',
              'visibleHistoryStartDateTime',
              'visibleHistoryStartDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMembers: t.procedure
    .input(z.object({ 'chat-id': z.string(), body: MicrosoftGraphConversationMemberSchema }))
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMembersCount: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMembersMicrosoftGraphAdd: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        values: z
          .array(z.union([MicrosoftGraphConversationMemberSchema, z.object({}).nullable()]))
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphActionResultPartSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMembersConversationMemberId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'conversationMember-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdMembersConversationMemberId: t.procedure
    .input(z.object({ 'chat-id': z.string(), 'conversationMember-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMembersConversationMemberId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'conversationMember-id': z.string(),
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessages: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessages: t.procedure
    .input(z.object({ 'chat-id': z.string(), body: MicrosoftGraphChatMessageSchema }))
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesCount: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphChatMessageSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdMessagesChatMessageId: t.procedure
    .input(z.object({ 'chat-id': z.string(), 'chatMessage-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMessagesChatMessageId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'contentBytes',
              'contentBytes desc',
              'contentType',
              'contentType desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'contentBytes', 'contentType']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdHostedContentsCount: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessageHostedContent-id': z.string(),
        $select: z
          .array(z.enum(['id', 'contentBytes', 'contentType']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessageHostedContent-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessageHostedContent-id': z.string(),
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdMicrosoftGraphSoftDelete: t.procedure
    .input(z.object({ 'chat-id': z.string(), 'chatMessage-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete: t.procedure
    .input(z.object({ 'chat-id': z.string(), 'chatMessage-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdReplies: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdReplies: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesCount: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphChatMessageSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'contentBytes',
              'contentBytes desc',
              'contentType',
              'contentType desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'contentBytes', 'contentType']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'chat-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          'chatMessageHostedContent-id': z.string(),
          $select: z
            .array(z.enum(['id', 'contentBytes', 'contentType']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'chat-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          'chatMessageHostedContent-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'chat-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          'chatMessageHostedContent-id': z.string(),
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphHideForUser: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        user: z
          .union([MicrosoftGraphTeamworkUserIdentitySchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphMarkChatReadForUser: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        user: z
          .union([MicrosoftGraphTeamworkUserIdentitySchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphMarkChatUnreadForUser: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        lastMessageReadDateTime: z.iso
          .datetime({ offset: true })
          .regex(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          )
          .nullable()
          .exactOptional(),
        user: z
          .union([MicrosoftGraphTeamworkUserIdentitySchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphSendActivityNotification: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        activityType: z.string().nullable().exactOptional(),
        chainId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
        previewText: z
          .union([MicrosoftGraphItemBodySchema, z.object({}).nullable()])
          .exactOptional(),
        recipient: z
          .union([MicrosoftGraphTeamworkNotificationRecipientSchema, z.object({}).nullable()])
          .exactOptional(),
        templateParameters: z
          .array(z.union([MicrosoftGraphKeyValuePairSchema, z.object({}).nullable()]))
          .exactOptional(),
        topic: z
          .union([MicrosoftGraphTeamworkActivityTopicSchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphUnhideForUser: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        user: z
          .union([MicrosoftGraphTeamworkUserIdentitySchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessages: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'message']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'message']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPinnedChatMessageInfoCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdPinnedMessages: t.procedure
    .input(z.object({ 'chat-id': z.string(), body: MicrosoftGraphPinnedChatMessageInfoSchema }))
    .output(MicrosoftGraphPinnedChatMessageInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessagesCount: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessagesPinnedChatMessageInfoId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'pinnedChatMessageInfo-id': z.string(),
        $select: z
          .array(z.enum(['id', 'message']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'message']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPinnedChatMessageInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdPinnedMessagesPinnedChatMessageInfoId: t.procedure
    .input(z.object({ 'chat-id': z.string(), 'pinnedChatMessageInfo-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdPinnedMessagesPinnedChatMessageInfoId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'pinnedChatMessageInfo-id': z.string(),
        body: MicrosoftGraphPinnedChatMessageInfoSchema,
      }),
    )
    .output(MicrosoftGraphPinnedChatMessageInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessagesPinnedChatMessageInfoIdMessage: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'pinnedChatMessageInfo-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabs: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'configuration',
              'configuration desc',
              'displayName',
              'displayName desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'teamsApp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsTabCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdTabs: t.procedure
    .input(z.object({ 'chat-id': z.string(), body: MicrosoftGraphTeamsTabSchema }))
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabsCount: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabsTeamsTabId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'teamsTab-id': z.string(),
        $select: z
          .array(z.enum(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'teamsApp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdTabsTeamsTabId: t.procedure
    .input(z.object({ 'chat-id': z.string(), 'teamsTab-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdTabsTeamsTabId: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'teamsTab-id': z.string(),
        body: MicrosoftGraphTeamsTabSchema,
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabsTeamsTabIdTeamsApp: t.procedure
    .input(
      z.object({
        'chat-id': z.string(),
        'teamsTab-id': z.string(),
        $select: z
          .array(
            z.enum(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appDefinitions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
