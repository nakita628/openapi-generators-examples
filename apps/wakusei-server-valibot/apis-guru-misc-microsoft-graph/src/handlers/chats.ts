import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphChatSchema,
  MicrosoftGraphConversationMemberSchema,
  MicrosoftGraphItemBodySchema,
  MicrosoftGraphKeyValuePairSchema,
  MicrosoftGraphTeamworkActivityTopicSchema,
  MicrosoftGraphTeamworkNotificationRecipientSchema,
  MicrosoftGraphTeamworkUserIdentitySchema,
} from '../components'

export const getChats = os
  .route({
    method: 'GET',
    path: '/chats',
    tags: ['chats.chat'],
    summary: 'List chats',
    description:
      'Retrieve the list of chats that the user is part of. This method supports federation. When a user ID is provided, the calling application must belong to the same tenant that the user belongs to.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChats = os
  .route({
    method: 'POST',
    path: '/chats',
    tags: ['chats.chat'],
    summary: 'Create chat',
    description: 'Create a new chat object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphChatSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsCount = os
  .route({ method: 'GET', path: '/chats/$count', summary: 'Get the number of the resource' })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsMicrosoftGraphGetAllMessages = os
  .route({
    method: 'GET',
    path: '/chats/microsoft.graph.getAllMessages()',
    tags: ['chats.Functions'],
    summary: 'Invoke function getAllMessages',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatId = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}',
    tags: ['chats.chat'],
    summary: 'Get chat',
    description:
      'Retrieve a single chat (without its messages). This method supports federation. To access a chat, at least one chat member must belong to the tenant the request initiated from.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatsChatId = os
  .route({
    method: 'DELETE',
    path: '/chats/{chat-id}',
    tags: ['chats.chat'],
    summary: 'Delete entity from chats',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'chat-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatsChatId = os
  .route({
    method: 'PATCH',
    path: '/chats/{chat-id}',
    tags: ['chats.chat'],
    summary: 'Update chat',
    description: 'Update the properties of a chat object.',
  })
  .input(v.object({ 'chat-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdInstalledApps = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/installedApps',
    tags: ['chats.teamsAppInstallation'],
    summary: 'List apps in chat',
    description: 'List all app installations within a chat.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'teamsApp', 'teamsAppDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'teamsApp', 'teamsAppDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdInstalledApps = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/installedApps',
    tags: ['chats.teamsAppInstallation'],
    summary: 'Add app to chat',
    description: 'Install a teamsApp to the specified chat.',
    successStatus: 201,
  })
  .input(v.object({ 'chat-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdInstalledAppsCount = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/installedApps/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdInstalledAppsTeamsAppInstallationId = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/installedApps/{teamsAppInstallation-id}',
    tags: ['chats.teamsAppInstallation'],
    summary: 'Get installedApps from chats',
    description: 'A collection of all the apps in the chat. Nullable.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'teamsAppInstallation-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'teamsApp', 'teamsAppDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'teamsApp', 'teamsAppDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatsChatIdInstalledAppsTeamsAppInstallationId = os
  .route({
    method: 'DELETE',
    path: '/chats/{chat-id}/installedApps/{teamsAppInstallation-id}',
    tags: ['chats.teamsAppInstallation'],
    summary: 'Delete navigation property installedApps for chats',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'chat-id': v.string(), 'teamsAppInstallation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatsChatIdInstalledAppsTeamsAppInstallationId = os
  .route({
    method: 'PATCH',
    path: '/chats/{chat-id}/installedApps/{teamsAppInstallation-id}',
    tags: ['chats.teamsAppInstallation'],
    summary: 'Update the navigation property installedApps in chats',
  })
  .input(v.object({ 'chat-id': v.string(), 'teamsAppInstallation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/installedApps/{teamsAppInstallation-id}/microsoft.graph.upgrade',
    tags: ['chats.Actions'],
    summary: 'Invoke action upgrade',
    description: 'Upgrade an app installation within a chat.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'chat-id': v.string(), 'teamsAppInstallation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsApp = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/installedApps/{teamsAppInstallation-id}/teamsApp',
    tags: ['chats.teamsAppInstallation'],
    summary: 'Get teamsApp from chats',
    description: 'The app that is installed.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'teamsAppInstallation-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appDefinitions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/installedApps/{teamsAppInstallation-id}/teamsAppDefinition',
    tags: ['chats.teamsAppInstallation'],
    summary: 'Get teamsAppDefinition from chats',
    description: 'The details of this version of the app.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'teamsAppInstallation-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'bot'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdLastMessagePreview = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/lastMessagePreview',
    tags: ['chats.chatMessageInfo'],
    summary: 'Get lastMessagePreview from chats',
    description:
      'Preview of the last message sent in the chat. Null if no messages have been sent in the chat. Currently, only the list chats operation supports this property.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatsChatIdLastMessagePreview = os
  .route({
    method: 'DELETE',
    path: '/chats/{chat-id}/lastMessagePreview',
    tags: ['chats.chatMessageInfo'],
    summary: 'Delete navigation property lastMessagePreview for chats',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'chat-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatsChatIdLastMessagePreview = os
  .route({
    method: 'PATCH',
    path: '/chats/{chat-id}/lastMessagePreview',
    tags: ['chats.chatMessageInfo'],
    summary: 'Update the navigation property lastMessagePreview in chats',
  })
  .input(v.object({ 'chat-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMembers = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/members',
    tags: ['chats.conversationMember'],
    summary: 'List members of a chat',
    description:
      'List all conversation members in a chat. This method supports federation. For one-on-one chats, at least one chat member must belong to the tenant the request initiates from. For group chats, the chat must be initiated by a user in the tenant the request initiates from.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMembers = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/members',
    tags: ['chats.conversationMember'],
    summary: 'Add member to a chat',
    description: 'Add a conversationMember to a chat.',
    successStatus: 201,
  })
  .input(v.object({ 'chat-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMembersCount = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/members/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMembersMicrosoftGraphAdd = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/members/microsoft.graph.add',
    tags: ['chats.Actions'],
    summary: 'Invoke action add',
    description:
      "Add multiple members in a single request to a team. The response provides details about which memberships could and couldn't be created.",
    successStatus: 201,
  })
  .input(
    v.object({
      'chat-id': v.string(),
      values: v.optional(
        v.array(v.union([MicrosoftGraphConversationMemberSchema, v.nullable(v.object({}))])),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMembersConversationMemberId = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/members/{conversationMember-id}',
    tags: ['chats.conversationMember'],
    summary: 'Get members from chats',
    description: 'A collection of all the members in the chat. Nullable.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'conversationMember-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatsChatIdMembersConversationMemberId = os
  .route({
    method: 'DELETE',
    path: '/chats/{chat-id}/members/{conversationMember-id}',
    tags: ['chats.conversationMember'],
    summary: 'Delete navigation property members for chats',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'chat-id': v.string(), 'conversationMember-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatsChatIdMembersConversationMemberId = os
  .route({
    method: 'PATCH',
    path: '/chats/{chat-id}/members/{conversationMember-id}',
    tags: ['chats.conversationMember'],
    summary: 'Update the navigation property members in chats',
  })
  .input(v.object({ 'chat-id': v.string(), 'conversationMember-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessages = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages',
    tags: ['chats.chatMessage'],
    summary: 'List messages in a chat',
    description:
      'Retrieve the list of messages in a chat. This method supports federation. To list chat messages in application context, the request must be made from the tenant that the channel owner belongs to (represented by the **tenantId** property on the channel).',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'hostedContents', 'replies'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMessages = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/messages',
    tags: ['chats.chatMessage'],
    summary: 'Send chatMessage in a channel or a chat',
    description: 'Send a new chatMessage in the specified channel or a chat.',
    successStatus: 201,
  })
  .input(v.object({ 'chat-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesCount = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages/microsoft.graph.delta()',
    tags: ['chats.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesChatMessageId = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages/{chatMessage-id}',
    tags: ['chats.chatMessage'],
    summary: 'Get messages from chats',
    description: 'A collection of all the messages in the chat. Nullable.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'hostedContents', 'replies'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatsChatIdMessagesChatMessageId = os
  .route({
    method: 'DELETE',
    path: '/chats/{chat-id}/messages/{chatMessage-id}',
    tags: ['chats.chatMessage'],
    summary: 'Delete navigation property messages for chats',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'chat-id': v.string(), 'chatMessage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatsChatIdMessagesChatMessageId = os
  .route({
    method: 'PATCH',
    path: '/chats/{chat-id}/messages/{chatMessage-id}',
    tags: ['chats.chatMessage'],
    summary: 'Update the navigation property messages in chats',
  })
  .input(v.object({ 'chat-id': v.string(), 'chatMessage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesChatMessageIdHostedContents = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/hostedContents',
    tags: ['chats.chatMessage'],
    summary: 'List hostedContents',
    description:
      'Retrieve the list of chatMessageHostedContent objects from a message. This API only lists the hosted content objects. To get the content bytes, see get chatmessage hosted content',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMessagesChatMessageIdHostedContents = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/hostedContents',
    tags: ['chats.chatMessage'],
    summary: 'Create new navigation property to hostedContents for chats',
    successStatus: 201,
  })
  .input(v.object({ 'chat-id': v.string(), 'chatMessage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesChatMessageIdHostedContentsCount = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/hostedContents/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}',
    tags: ['chats.chatMessage'],
    summary: 'Get hostedContents from chats',
    description:
      'Content in a message hosted by Microsoft Teams - for example, images or code snippets.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessageHostedContent-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId = os
  .route({
    method: 'DELETE',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}',
    tags: ['chats.chatMessage'],
    summary: 'Delete navigation property hostedContents for chats',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessageHostedContent-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId = os
  .route({
    method: 'PATCH',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}',
    tags: ['chats.chatMessage'],
    summary: 'Update the navigation property hostedContents in chats',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessageHostedContent-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMessagesChatMessageIdMicrosoftGraphSoftDelete = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/microsoft.graph.softDelete',
    tags: ['chats.Actions'],
    summary: 'Invoke action softDelete',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'chat-id': v.string(), 'chatMessage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/microsoft.graph.undoSoftDelete',
    tags: ['chats.Actions'],
    summary: 'Invoke action undoSoftDelete',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'chat-id': v.string(), 'chatMessage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesChatMessageIdReplies = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/replies',
    tags: ['chats.chatMessage'],
    summary: 'List replies',
    description:
      'List all the replies to a message in a channel of a team. This method lists only the replies of the specified message, if any. To get the message itself, simply call get channel message.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'hostedContents', 'replies'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMessagesChatMessageIdReplies = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/replies',
    tags: ['chats.chatMessage'],
    summary: 'Send replies to a message in a channel',
    description: 'Send a new reply to a chatMessage in a specified channel.',
    successStatus: 201,
  })
  .input(v.object({ 'chat-id': v.string(), 'chatMessage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesChatMessageIdRepliesCount = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesChatMessageIdRepliesMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/microsoft.graph.delta()',
    tags: ['chats.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1 = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}',
    tags: ['chats.chatMessage'],
    summary: 'Get replies from chats',
    description: 'Replies for a specified message. Supports $expand for channel messages.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessage-id1': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'hostedContents', 'replies'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatsChatIdMessagesChatMessageIdRepliesChatMessageId1 = os
  .route({
    method: 'DELETE',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}',
    tags: ['chats.chatMessage'],
    summary: 'Delete navigation property replies for chats',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessage-id1': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatsChatIdMessagesChatMessageIdRepliesChatMessageId1 = os
  .route({
    method: 'PATCH',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}',
    tags: ['chats.chatMessage'],
    summary: 'Update the navigation property replies in chats',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessage-id1': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents',
    tags: ['chats.chatMessage'],
    summary: 'List hostedContents',
    description:
      'Retrieve the list of chatMessageHostedContent objects from a message. This API only lists the hosted content objects. To get the content bytes, see get chatmessage hosted content',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessage-id1': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents',
    tags: ['chats.chatMessage'],
    summary: 'Create new navigation property to hostedContents for chats',
    successStatus: 201,
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessage-id1': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessage-id1': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'GET',
      path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['chats.chatMessage'],
      summary: 'Get hostedContents from chats',
      description:
        'Content in a message hosted by Microsoft Teams - for example, images or code snippets.',
    })
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        'chatMessageHostedContent-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'DELETE',
      path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['chats.chatMessage'],
      summary: 'Delete navigation property hostedContents for chats',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        'chatMessageHostedContent-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'PATCH',
      path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['chats.chatMessage'],
      summary: 'Update the navigation property hostedContents in chats',
    })
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        'chatMessageHostedContent-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.softDelete',
    tags: ['chats.Actions'],
    summary: 'Invoke action softDelete',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessage-id1': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete =
  os
    .route({
      method: 'POST',
      path: '/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.undoSoftDelete',
      tags: ['chats.Actions'],
      summary: 'Invoke action undoSoftDelete',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'chat-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMicrosoftGraphHideForUser = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/microsoft.graph.hideForUser',
    tags: ['chats.Actions'],
    summary: 'Invoke action hideForUser',
    description: 'Hide a chat for a user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      user: v.optional(
        v.union([MicrosoftGraphTeamworkUserIdentitySchema, v.nullable(v.object({}))]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMicrosoftGraphMarkChatReadForUser = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/microsoft.graph.markChatReadForUser',
    tags: ['chats.Actions'],
    summary: 'Invoke action markChatReadForUser',
    description: 'Mark a chat as read for a user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      user: v.optional(
        v.union([MicrosoftGraphTeamworkUserIdentitySchema, v.nullable(v.object({}))]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMicrosoftGraphMarkChatUnreadForUser = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/microsoft.graph.markChatUnreadForUser',
    tags: ['chats.Actions'],
    summary: 'Invoke action markChatUnreadForUser',
    description: 'Mark a chat as unread for a user.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMicrosoftGraphSendActivityNotification = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/microsoft.graph.sendActivityNotification',
    tags: ['chats.Actions'],
    summary: 'Invoke action sendActivityNotification',
    description:
      'Send an activity feed notification in scope of a chat. For more details about sending notifications and the requirements for doing so, see sending Teams activity notifications.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdMicrosoftGraphUnhideForUser = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/microsoft.graph.unhideForUser',
    tags: ['chats.Actions'],
    summary: 'Invoke action unhideForUser',
    description: 'Unhide a chat for a user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      user: v.optional(
        v.union([MicrosoftGraphTeamworkUserIdentitySchema, v.nullable(v.object({}))]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdPinnedMessages = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/pinnedMessages',
    tags: ['chats.pinnedChatMessageInfo'],
    summary: 'List pinnedChatMessages in a chat',
    description: 'Get a list of pinnedChatMessages in a chat.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'message'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'message'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdPinnedMessages = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/pinnedMessages',
    tags: ['chats.pinnedChatMessageInfo'],
    summary: 'Pin a message in a chat',
    description:
      'Pin a chat message in the specified chat. This API cannot create a new chat; you must use the list chats method to retrieve the ID of an existing chat before you can pin a chat message.',
    successStatus: 201,
  })
  .input(v.object({ 'chat-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdPinnedMessagesCount = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/pinnedMessages/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdPinnedMessagesPinnedChatMessageInfoId = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/pinnedMessages/{pinnedChatMessageInfo-id}',
    tags: ['chats.pinnedChatMessageInfo'],
    summary: 'Get pinnedMessages from chats',
    description: 'A collection of all the pinned messages in the chat. Nullable.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'pinnedChatMessageInfo-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'message'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'message'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatsChatIdPinnedMessagesPinnedChatMessageInfoId = os
  .route({
    method: 'DELETE',
    path: '/chats/{chat-id}/pinnedMessages/{pinnedChatMessageInfo-id}',
    tags: ['chats.pinnedChatMessageInfo'],
    summary: 'Delete navigation property pinnedMessages for chats',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'chat-id': v.string(), 'pinnedChatMessageInfo-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatsChatIdPinnedMessagesPinnedChatMessageInfoId = os
  .route({
    method: 'PATCH',
    path: '/chats/{chat-id}/pinnedMessages/{pinnedChatMessageInfo-id}',
    tags: ['chats.pinnedChatMessageInfo'],
    summary: 'Update the navigation property pinnedMessages in chats',
  })
  .input(v.object({ 'chat-id': v.string(), 'pinnedChatMessageInfo-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdPinnedMessagesPinnedChatMessageInfoIdMessage = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/pinnedMessages/{pinnedChatMessageInfo-id}/message',
    tags: ['chats.pinnedChatMessageInfo'],
    summary: 'Get message from chats',
    description: 'Represents details about the chat message that is pinned.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'pinnedChatMessageInfo-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'hostedContents', 'replies'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdTabs = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/tabs',
    tags: ['chats.teamsTab'],
    summary: 'List tabs in chat',
    description: 'Retrieve the list of tabs in the specified chat.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'teamsApp'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatsChatIdTabs = os
  .route({
    method: 'POST',
    path: '/chats/{chat-id}/tabs',
    tags: ['chats.teamsTab'],
    summary: 'Add tab to chat',
    description:
      'Add (pin) a tab to the specified chat. \nThe corresponding app must already be installed in the chat.',
    successStatus: 201,
  })
  .input(v.object({ 'chat-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdTabsCount = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/tabs/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdTabsTeamsTabId = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/tabs/{teamsTab-id}',
    tags: ['chats.teamsTab'],
    summary: 'Get tabs from chats',
    description: 'A collection of all the tabs in the chat. Nullable.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'teamsTab-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'teamsApp'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatsChatIdTabsTeamsTabId = os
  .route({
    method: 'DELETE',
    path: '/chats/{chat-id}/tabs/{teamsTab-id}',
    tags: ['chats.teamsTab'],
    summary: 'Delete navigation property tabs for chats',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'chat-id': v.string(), 'teamsTab-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatsChatIdTabsTeamsTabId = os
  .route({
    method: 'PATCH',
    path: '/chats/{chat-id}/tabs/{teamsTab-id}',
    tags: ['chats.teamsTab'],
    summary: 'Update the navigation property tabs in chats',
  })
  .input(v.object({ 'chat-id': v.string(), 'teamsTab-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatsChatIdTabsTeamsTabIdTeamsApp = os
  .route({
    method: 'GET',
    path: '/chats/{chat-id}/tabs/{teamsTab-id}/teamsApp',
    tags: ['chats.teamsTab'],
    summary: 'Get teamsApp from chats',
    description:
      'The application that is linked to the tab. This cannot be changed after tab creation.',
  })
  .input(
    v.object({
      'chat-id': v.string(),
      'teamsTab-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appDefinitions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
