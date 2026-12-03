import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphClonableTeamPartsSchema,
  MicrosoftGraphConversationMemberSchema,
  MicrosoftGraphItemBodySchema,
  MicrosoftGraphKeyValuePairSchema,
  MicrosoftGraphTeamSchema,
  MicrosoftGraphTeamVisibilityTypeSchema,
  MicrosoftGraphTeamworkActivityTopicSchema,
  MicrosoftGraphTeamworkNotificationRecipientSchema,
} from '../components'

export const getTeams = os
  .route({
    method: 'GET',
    path: '/teams',
    tags: ['teams.team'],
    summary: 'Get team',
    description: 'Retrieve the properties and relationships of the specified team.',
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
              'classification',
              'classification desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'funSettings',
              'funSettings desc',
              'guestSettings',
              'guestSettings desc',
              'internalId',
              'internalId desc',
              'isArchived',
              'isArchived desc',
              'memberSettings',
              'memberSettings desc',
              'messagingSettings',
              'messagingSettings desc',
              'specialization',
              'specialization desc',
              'summary',
              'summary desc',
              'tenantId',
              'tenantId desc',
              'visibility',
              'visibility desc',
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
              'classification',
              'createdDateTime',
              'description',
              'displayName',
              'funSettings',
              'guestSettings',
              'internalId',
              'isArchived',
              'memberSettings',
              'messagingSettings',
              'specialization',
              'summary',
              'tenantId',
              'visibility',
              'webUrl',
              'allChannels',
              'channels',
              'group',
              'incomingChannels',
              'installedApps',
              'members',
              'operations',
              'photo',
              'primaryChannel',
              'tags',
              'template',
              'schedule',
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
              'allChannels',
              'channels',
              'group',
              'incomingChannels',
              'installedApps',
              'members',
              'operations',
              'photo',
              'primaryChannel',
              'tags',
              'template',
              'schedule',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeams = os
  .route({
    method: 'POST',
    path: '/teams',
    tags: ['teams.team'],
    summary: 'Create team',
    description: 'Create a new team.',
    successStatus: 201,
  })
  .input(MicrosoftGraphTeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsCount = os
  .route({ method: 'GET', path: '/teams/$count', summary: 'Get the number of the resource' })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsMicrosoftGraphGetAllMessages = os
  .route({
    method: 'GET',
    path: '/teams/microsoft.graph.getAllMessages()',
    tags: ['teams.Functions'],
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

export const getTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}',
    tags: ['teams.team'],
    summary: 'Get team',
    description: 'Retrieve the properties and relationships of the specified team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'classification',
              'createdDateTime',
              'description',
              'displayName',
              'funSettings',
              'guestSettings',
              'internalId',
              'isArchived',
              'memberSettings',
              'messagingSettings',
              'specialization',
              'summary',
              'tenantId',
              'visibility',
              'webUrl',
              'allChannels',
              'channels',
              'group',
              'incomingChannels',
              'installedApps',
              'members',
              'operations',
              'photo',
              'primaryChannel',
              'tags',
              'template',
              'schedule',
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
              'allChannels',
              'channels',
              'group',
              'incomingChannels',
              'installedApps',
              'members',
              'operations',
              'photo',
              'primaryChannel',
              'tags',
              'template',
              'schedule',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}',
    tags: ['teams.team'],
    summary: 'Delete entity from teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}',
    tags: ['teams.team'],
    summary: 'Update team',
    description: 'Update the properties of the specified team.',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdAllChannels = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/allChannels',
    tags: ['teams.channel'],
    summary: 'List allChannels',
    description:
      'Get the list of channels either in this team or shared with this team (incoming channels).',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'email',
              'email desc',
              'isFavoriteByDefault',
              'isFavoriteByDefault desc',
              'membershipType',
              'membershipType desc',
              'tenantId',
              'tenantId desc',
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
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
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
            v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdAllChannelsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/allChannels/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdAllChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/allChannels/{channel-id}',
    tags: ['teams.channel'],
    summary: 'Get allChannels from teams',
    description: 'List of channels either hosted in or shared with the team (incoming channels).',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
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
            v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannels = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels',
    tags: ['teams.channel'],
    summary: 'List channels',
    description: 'Retrieve the list of channels in this team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'email',
              'email desc',
              'isFavoriteByDefault',
              'isFavoriteByDefault desc',
              'membershipType',
              'membershipType desc',
              'tenantId',
              'tenantId desc',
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
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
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
            v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdChannels = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels',
    tags: ['teams.channel'],
    summary: 'Create channel',
    description:
      "Create a new channel in a team, as specified in the request body.  When you create a channel, the maximum length of the channel's `displayName` is 50 characters. This is the name that appears to the user in Microsoft Teams. If you're creating a private channel, you can add a maximum of 200 members.",
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsMicrosoftGraphGetAllMessages = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/microsoft.graph.getAllMessages()',
    tags: ['teams.Functions'],
    summary: 'Invoke function getAllMessages',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const getTeamsTeamIdChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}',
    tags: ['teams.channel'],
    summary: 'Get channels from teams',
    description: 'The collection of channels and messages associated with the team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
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
            v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdChannelsChannelId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/channels/{channel-id}',
    tags: ['teams.channel'],
    summary: 'Delete navigation property channels for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdChannelsChannelId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/channels/{channel-id}',
    tags: ['teams.channel'],
    summary: 'Update the navigation property channels in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdFilesFolder = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/filesFolder',
    tags: ['teams.channel'],
    summary: 'Get filesFolder',
    description: 'Get the metadata for the location where the files of a channel are stored. ',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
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
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdFilesFolderContent = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/filesFolder/content',
    tags: ['teams.channel'],
    summary: 'Get content for the navigation property filesFolder from teams',
    description: 'The content stream, if the item represents a file.',
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsTeamIdChannelsChannelIdFilesFolderContent = os
  .route({
    method: 'PUT',
    path: '/teams/{team-id}/channels/{channel-id}/filesFolder/content',
    tags: ['teams.channel'],
    summary: 'Update content for the navigation property filesFolder in teams',
    description: 'The content stream, if the item represents a file.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMembers = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/members',
    tags: ['teams.channel'],
    summary: 'List members of a channel',
    description:
      'Retrieve a list of conversationMembers from a channel. This method supports federation. Only a user who is a member of the shared channel can retrieve the channel member list.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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

export const postTeamsTeamIdChannelsChannelIdMembers = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels/{channel-id}/members',
    tags: ['teams.channel'],
    summary: 'Add conversationMember',
    description: 'Add a conversationMember to a channel.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMembersCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/members/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdChannelsChannelIdMembersMicrosoftGraphAdd = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels/{channel-id}/members/microsoft.graph.add',
    tags: ['teams.Actions'],
    summary: 'Invoke action add',
    description:
      "Add multiple members in a single request to a team. The response provides details about which memberships could and couldn't be created.",
    successStatus: 201,
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      values: v.optional(
        v.array(v.union([MicrosoftGraphConversationMemberSchema, v.nullable(v.object({}))])),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMembersConversationMemberId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/members/{conversationMember-id}',
    tags: ['teams.channel'],
    summary: 'Get members from teams',
    description: 'A collection of membership records associated with the channel.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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

export const deleteTeamsTeamIdChannelsChannelIdMembersConversationMemberId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/channels/{channel-id}/members/{conversationMember-id}',
    tags: ['teams.channel'],
    summary: 'Delete navigation property members for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      'conversationMember-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdChannelsChannelIdMembersConversationMemberId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/channels/{channel-id}/members/{conversationMember-id}',
    tags: ['teams.channel'],
    summary: 'Update the navigation property members in teams',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      'conversationMember-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMessages = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/messages',
    tags: ['teams.channel'],
    summary: 'List channel messages',
    description:
      'Retrieve the list of messages (without the replies) in a channel of a team.  To get the replies for a message, call the list message replies or the get message reply API.  This method supports federation. To list channel messages in application context, the request must be made from the tenant that the channel owner belongs to (represented by the **tenantId** property on the channel).',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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

export const postTeamsTeamIdChannelsChannelIdMessages = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels/{channel-id}/messages',
    tags: ['teams.channel'],
    summary: 'Send chatMessage in a channel or a chat',
    description: 'Send a new chatMessage in the specified channel or a chat.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMessagesCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/messages/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMessagesMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/messages/microsoft.graph.delta()',
    tags: ['teams.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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

export const getTeamsTeamIdChannelsChannelIdMessagesChatMessageId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}',
    tags: ['teams.channel'],
    summary: 'Get messages from teams',
    description:
      'A collection of all the messages in the channel. A navigation property. Nullable.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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

export const deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}',
    tags: ['teams.channel'],
    summary: 'Delete navigation property messages for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({ 'team-id': v.string(), 'channel-id': v.string(), 'chatMessage-id': v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdChannelsChannelIdMessagesChatMessageId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}',
    tags: ['teams.channel'],
    summary: 'Update the navigation property messages in teams',
  })
  .input(
    v.object({ 'team-id': v.string(), 'channel-id': v.string(), 'chatMessage-id': v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents',
    tags: ['teams.channel'],
    summary: 'List hostedContents',
    description:
      'Retrieve the list of chatMessageHostedContent objects from a message. This API only lists the hosted content objects. To get the content bytes, see get chatmessage hosted content',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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

export const postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents',
    tags: ['teams.channel'],
    summary: 'Create new navigation property to hostedContents for teams',
    successStatus: 201,
  })
  .input(
    v.object({ 'team-id': v.string(), 'channel-id': v.string(), 'chatMessage-id': v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      'chatMessage-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['teams.channel'],
      summary: 'Get hostedContents from teams',
      description:
        'Content in a message hosted by Microsoft Teams - for example, images or code snippets.',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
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

export const deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'DELETE',
      path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['teams.channel'],
      summary: 'Delete navigation property hostedContents for teams',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessageHostedContent-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'PATCH',
      path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['teams.channel'],
      summary: 'Update the navigation property hostedContents in teams',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessageHostedContent-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphSoftDelete = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/microsoft.graph.softDelete',
    tags: ['teams.Actions'],
    summary: 'Invoke action softDelete',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({ 'team-id': v.string(), 'channel-id': v.string(), 'chatMessage-id': v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/microsoft.graph.undoSoftDelete',
    tags: ['teams.Actions'],
    summary: 'Invoke action undoSoftDelete',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({ 'team-id': v.string(), 'channel-id': v.string(), 'chatMessage-id': v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies',
    tags: ['teams.channel'],
    summary: 'List replies',
    description:
      'List all the replies to a message in a channel of a team. This method lists only the replies of the specified message, if any. To get the message itself, simply call get channel message.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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

export const postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies',
    tags: ['teams.channel'],
    summary: 'Send replies to a message in a channel',
    description: 'Send a new reply to a chatMessage in a specified channel.',
    successStatus: 201,
  })
  .input(
    v.object({ 'team-id': v.string(), 'channel-id': v.string(), 'chatMessage-id': v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      'chatMessage-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/microsoft.graph.delta()',
    tags: ['teams.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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

export const getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1 = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}',
    tags: ['teams.channel'],
    summary: 'Get replies from teams',
    description: 'Replies for a specified message. Supports $expand for channel messages.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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

export const deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1 = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}',
    tags: ['teams.channel'],
    summary: 'Delete navigation property replies for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessage-id1': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1 = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}',
    tags: ['teams.channel'],
    summary: 'Update the navigation property replies in teams',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessage-id1': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents',
      tags: ['teams.channel'],
      summary: 'List hostedContents',
      description:
        'Retrieve the list of chatMessageHostedContent objects from a message. This API only lists the hosted content objects. To get the content bytes, see get chatmessage hosted content',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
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

export const postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents =
  os
    .route({
      method: 'POST',
      path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents',
      tags: ['teams.channel'],
      summary: 'Create new navigation property to hostedContents for teams',
      successStatus: 201,
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['teams.channel'],
      summary: 'Get hostedContents from teams',
      description:
        'Content in a message hosted by Microsoft Teams - for example, images or code snippets.',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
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

export const deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'DELETE',
      path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['teams.channel'],
      summary: 'Delete navigation property hostedContents for teams',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        'chatMessageHostedContent-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'PATCH',
      path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['teams.channel'],
      summary: 'Update the navigation property hostedContents in teams',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        'chatMessageHostedContent-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete =
  os
    .route({
      method: 'POST',
      path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.softDelete',
      tags: ['teams.Actions'],
      summary: 'Invoke action softDelete',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete =
  os
    .route({
      method: 'POST',
      path: '/teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.undoSoftDelete',
      tags: ['teams.Actions'],
      summary: 'Invoke action undoSoftDelete',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdChannelsChannelIdMicrosoftGraphCompleteMigration = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels/{channel-id}/microsoft.graph.completeMigration',
    tags: ['teams.Actions'],
    summary: 'Invoke action completeMigration',
    description:
      'Complete the message migration process by removing `migration mode` from a channel in a team. `Migration mode` is a special state that prevents certain operations, like sending messages and adding members, during the data migration process. After a **completeMigration** request is made, you cannot import additional messages into the team. You can add members to the team after the request returns a successful response.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName =
  os
    .route({
      method: 'GET',
      path: "/teams/{team-id}/channels/{channel-id}/microsoft.graph.doesUserHaveAccess(userId='@userId',tenantId='@tenantId',userPrincipalName='@userPrincipalName')",
      tags: ['teams.Functions'],
      summary: 'Invoke function doesUserHaveAccess',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        userId: v.optional(v.nullable(v.string())),
        tenantId: v.optional(v.nullable(v.string())),
        userPrincipalName: v.optional(v.nullable(v.string())),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdChannelsChannelIdMicrosoftGraphProvisionEmail = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels/{channel-id}/microsoft.graph.provisionEmail',
    tags: ['teams.Actions'],
    summary: 'Invoke action provisionEmail',
    description:
      "Provision an email address for a channel. Microsoft Teams doesn't automatically provision an email address for a **channel** by default. To have Teams provision an email address, you can call **provisionEmail**, or through the Teams user interface, select **Get email address**, which triggers Teams to generate an email address if it has not already provisioned one. To remove the email address of a **channel**, use the removeEmail method.",
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdChannelsChannelIdMicrosoftGraphRemoveEmail = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels/{channel-id}/microsoft.graph.removeEmail',
    tags: ['teams.Actions'],
    summary: 'Invoke action removeEmail',
    description:
      'Remove the email address of a channel. You can remove an email address only if it was provisioned using the provisionEmail method or through the Microsoft Teams client.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdSharedWithTeams = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/sharedWithTeams',
    tags: ['teams.channel'],
    summary: 'List sharedWithChannelTeamInfo',
    description:
      'Get the list of teams that has been shared a specified channel. This operation is allowed only for channels with a **membershipType** value of `shared`.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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
              'tenantId',
              'tenantId desc',
              'isHostTeam',
              'isHostTeam desc',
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
            v.picklist(['id', 'displayName', 'tenantId', 'isHostTeam', 'team', 'allowedMembers']),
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
          v.array(v.picklist(['*', 'team', 'allowedMembers'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdChannelsChannelIdSharedWithTeams = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels/{channel-id}/sharedWithTeams',
    tags: ['teams.channel'],
    summary: 'Create new navigation property to sharedWithTeams for teams',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdSharedWithTeamsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/sharedWithTeams/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/sharedWithTeams/{sharedWithChannelTeamInfo-id}',
    tags: ['teams.channel'],
    summary: 'Get sharedWithTeams from teams',
    description: 'A collection of teams with which a channel is shared.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      'sharedWithChannelTeamInfo-id': v.string(),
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
            v.picklist(['id', 'displayName', 'tenantId', 'isHostTeam', 'team', 'allowedMembers']),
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
          v.array(v.picklist(['*', 'team', 'allowedMembers'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/channels/{channel-id}/sharedWithTeams/{sharedWithChannelTeamInfo-id}',
    tags: ['teams.channel'],
    summary: 'Delete navigation property sharedWithTeams for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      'sharedWithChannelTeamInfo-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/channels/{channel-id}/sharedWithTeams/{sharedWithChannelTeamInfo-id}',
    tags: ['teams.channel'],
    summary: 'Update the navigation property sharedWithTeams in teams',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      'sharedWithChannelTeamInfo-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/channels/{channel-id}/sharedWithTeams/{sharedWithChannelTeamInfo-id}/allowedMembers',
      tags: ['teams.channel'],
      summary: 'List allowedMembers',
      description:
        'Get the list of conversationMembers who can access a shared channel. This method does not return the following conversationMembers from the team:\n- Users with `Guest` role\n- Users who are externally authenticated in the tenant',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'sharedWithChannelTeamInfo-id': v.string(),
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

export const getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/channels/{channel-id}/sharedWithTeams/{sharedWithChannelTeamInfo-id}/allowedMembers/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'sharedWithChannelTeamInfo-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/channels/{channel-id}/sharedWithTeams/{sharedWithChannelTeamInfo-id}/allowedMembers/{conversationMember-id}',
      tags: ['teams.channel'],
      summary: 'Get allowedMembers from teams',
      description: 'A collection of team members who have access to the shared channel.',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'sharedWithChannelTeamInfo-id': v.string(),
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

export const getTeamsTeamIdChannelsChannelIdTabs = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/tabs',
    tags: ['teams.channel'],
    summary: 'List tabs in channel',
    description: 'Retrieve the list of tabs in the specified channel within a team. ',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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

export const postTeamsTeamIdChannelsChannelIdTabs = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/channels/{channel-id}/tabs',
    tags: ['teams.channel'],
    summary: 'Create new navigation property to tabs for teams',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdTabsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/tabs/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdTabsTeamsTabId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/tabs/{teamsTab-id}',
    tags: ['teams.channel'],
    summary: 'Get tabs from teams',
    description: 'A collection of all the tabs in the channel. A navigation property.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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

export const deleteTeamsTeamIdChannelsChannelIdTabsTeamsTabId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/channels/{channel-id}/tabs/{teamsTab-id}',
    tags: ['teams.channel'],
    summary: 'Delete navigation property tabs for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string(), 'teamsTab-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdChannelsChannelIdTabsTeamsTabId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/channels/{channel-id}/tabs/{teamsTab-id}',
    tags: ['teams.channel'],
    summary: 'Update the navigation property tabs in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'channel-id': v.string(), 'teamsTab-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdChannelsChannelIdTabsTeamsTabIdTeamsApp = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/channels/{channel-id}/tabs/{teamsTab-id}/teamsApp',
    tags: ['teams.channel'],
    summary: 'Get teamsApp from teams',
    description:
      'The application that is linked to the tab. This cannot be changed after tab creation.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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

export const getTeamsTeamIdGroup = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/group',
    tags: ['teams.group'],
    summary: 'Get group from teams',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'deletedDateTime',
              'assignedLabels',
              'assignedLicenses',
              'classification',
              'createdDateTime',
              'description',
              'displayName',
              'expirationDateTime',
              'groupTypes',
              'hasMembersWithLicenseErrors',
              'isAssignableToRole',
              'licenseProcessingState',
              'mail',
              'mailEnabled',
              'mailNickname',
              'membershipRule',
              'membershipRuleProcessingState',
              'onPremisesDomainName',
              'onPremisesLastSyncDateTime',
              'onPremisesNetBiosName',
              'onPremisesProvisioningErrors',
              'onPremisesSamAccountName',
              'onPremisesSecurityIdentifier',
              'onPremisesSyncEnabled',
              'preferredDataLocation',
              'preferredLanguage',
              'proxyAddresses',
              'renewedDateTime',
              'securityEnabled',
              'securityIdentifier',
              'theme',
              'visibility',
              'allowExternalSenders',
              'autoSubscribeNewMembers',
              'hideFromAddressLists',
              'hideFromOutlookClients',
              'isSubscribedByMail',
              'unseenCount',
              'isArchived',
              'appRoleAssignments',
              'createdOnBehalfOf',
              'memberOf',
              'members',
              'membersWithLicenseErrors',
              'owners',
              'permissionGrants',
              'settings',
              'transitiveMemberOf',
              'transitiveMembers',
              'acceptedSenders',
              'calendar',
              'calendarView',
              'conversations',
              'events',
              'rejectedSenders',
              'threads',
              'drive',
              'drives',
              'sites',
              'extensions',
              'groupLifecyclePolicies',
              'planner',
              'onenote',
              'photo',
              'photos',
              'team',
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
              'appRoleAssignments',
              'createdOnBehalfOf',
              'memberOf',
              'members',
              'membersWithLicenseErrors',
              'owners',
              'permissionGrants',
              'settings',
              'transitiveMemberOf',
              'transitiveMembers',
              'acceptedSenders',
              'calendar',
              'calendarView',
              'conversations',
              'events',
              'rejectedSenders',
              'threads',
              'drive',
              'drives',
              'sites',
              'extensions',
              'groupLifecyclePolicies',
              'planner',
              'onenote',
              'photo',
              'photos',
              'team',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdIncomingChannels = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/incomingChannels',
    tags: ['teams.channel'],
    summary: 'List incomingChannels',
    description: 'Get the list of incoming channels (channels shared with a team).',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'email',
              'email desc',
              'isFavoriteByDefault',
              'isFavoriteByDefault desc',
              'membershipType',
              'membershipType desc',
              'tenantId',
              'tenantId desc',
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
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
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
            v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdIncomingChannelsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/incomingChannels/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdIncomingChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/incomingChannels/{channel-id}',
    tags: ['teams.channel'],
    summary: 'Get incomingChannels from teams',
    description: 'List of channels shared with the team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'channel-id': v.string(),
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
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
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
            v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdInstalledApps = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/installedApps',
    tags: ['teams.teamsAppInstallation'],
    summary: 'List apps in team',
    description: 'Retrieve a list of apps installed in the specified team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const postTeamsTeamIdInstalledApps = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/installedApps',
    tags: ['teams.teamsAppInstallation'],
    summary: 'Add app to team',
    description: 'Install an app to the specified team.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdInstalledAppsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/installedApps/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdInstalledAppsTeamsAppInstallationId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/installedApps/{teamsAppInstallation-id}',
    tags: ['teams.teamsAppInstallation'],
    summary: 'Get installedApps from teams',
    description: 'The apps installed in this team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const deleteTeamsTeamIdInstalledAppsTeamsAppInstallationId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/installedApps/{teamsAppInstallation-id}',
    tags: ['teams.teamsAppInstallation'],
    summary: 'Delete navigation property installedApps for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'teamsAppInstallation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdInstalledAppsTeamsAppInstallationId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/installedApps/{teamsAppInstallation-id}',
    tags: ['teams.teamsAppInstallation'],
    summary: 'Update the navigation property installedApps in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'teamsAppInstallation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/installedApps/{teamsAppInstallation-id}/microsoft.graph.upgrade',
    tags: ['teams.Actions'],
    summary: 'Invoke action upgrade',
    description: 'Upgrade an app installation within a chat.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'teamsAppInstallation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsApp = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/installedApps/{teamsAppInstallation-id}/teamsApp',
    tags: ['teams.teamsAppInstallation'],
    summary: 'Get teamsApp from teams',
    description: 'The app that is installed.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const getTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/installedApps/{teamsAppInstallation-id}/teamsAppDefinition',
    tags: ['teams.teamsAppInstallation'],
    summary: 'Get teamsAppDefinition from teams',
    description: 'The details of this version of the app.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const getTeamsTeamIdMembers = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/members',
    tags: ['teams.conversationMember'],
    summary: 'List members of team',
    description: 'Get the conversationMember collection of a team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const postTeamsTeamIdMembers = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/members',
    tags: ['teams.conversationMember'],
    summary: 'Add member to team',
    description: 'Add a new conversationMember to a team.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdMembersCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/members/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdMembersMicrosoftGraphAdd = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/members/microsoft.graph.add',
    tags: ['teams.Actions'],
    summary: 'Invoke action add',
    description:
      "Add multiple members in a single request to a team. The response provides details about which memberships could and couldn't be created.",
    successStatus: 201,
  })
  .input(
    v.object({
      'team-id': v.string(),
      values: v.optional(
        v.array(v.union([MicrosoftGraphConversationMemberSchema, v.nullable(v.object({}))])),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdMembersConversationMemberId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/members/{conversationMember-id}',
    tags: ['teams.conversationMember'],
    summary: 'Get members from teams',
    description: 'Members and owners of the team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const deleteTeamsTeamIdMembersConversationMemberId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/members/{conversationMember-id}',
    tags: ['teams.conversationMember'],
    summary: 'Delete navigation property members for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'conversationMember-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdMembersConversationMemberId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/members/{conversationMember-id}',
    tags: ['teams.conversationMember'],
    summary: 'Update the navigation property members in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'conversationMember-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdMicrosoftGraphArchive = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/microsoft.graph.archive',
    tags: ['teams.Actions'],
    summary: 'Invoke action archive',
    description:
      "Archive the specified team. \nWhen a team is archived, users can no longer send or like messages on any channel in the team, edit the team's name, description, or other settings, or in general make most changes to the team.\nMembership changes to the team continue to be allowed. Archiving is an async operation. A team is archived once the async operation completes successfully, which may occur subsequent to a response from this API. To archive a team, the team and group must have an owner. To restore a team from its archived state, use the API to unarchive.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'team-id': v.string(),
      shouldSetSpoSiteReadOnlyForMembers: v.optional(v.optional(v.nullable(v.boolean()), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdMicrosoftGraphClone = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/microsoft.graph.clone',
    tags: ['teams.Actions'],
    summary: 'Invoke action clone',
    description:
      "Create a copy of a team. This operation also creates a copy of the corresponding group.\nYou can specify which parts of the team to clone: When tabs are cloned, they are put into an unconfigured state \n-- they are displayed on the tab bar in Microsoft Teams, and the first time you open them, you'll go through the configuration screen. \n(If the person opening the tab does not have permission to configure apps, they will see a message explaining that the tab hasn't been configured.) Cloning is a long-running operation.\nAfter the POST clone returns, you need to GET the operation to see if it's 'running' or 'succeeded' or 'failed'. \nYou should continue to GET until the status is not 'running'. \nThe recommended delay between GETs is 5 seconds.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'team-id': v.string(),
      classification: v.optional(v.nullable(v.string())),
      description: v.optional(v.nullable(v.string())),
      displayName: v.optional(v.nullable(v.string())),
      mailNickname: v.optional(v.nullable(v.string())),
      partsToClone: v.optional(MicrosoftGraphClonableTeamPartsSchema),
      visibility: v.optional(MicrosoftGraphTeamVisibilityTypeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdMicrosoftGraphCompleteMigration = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/microsoft.graph.completeMigration',
    tags: ['teams.Actions'],
    summary: 'Invoke action completeMigration',
    description:
      'Complete the message migration process by removing `migration mode` from a team. `Migration mode` is a special state where certain operations are barred, like message POST and membership operations during the data migration process. After a **completeMigration** request is made, you cannot import additional messages into the team. You can add members to the team after the request returns a successful response.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdMicrosoftGraphSendActivityNotification = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/microsoft.graph.sendActivityNotification',
    tags: ['teams.Actions'],
    summary: 'Invoke action sendActivityNotification',
    description:
      'Send an activity feed notification in the scope of a team. For more details about sending notifications and the requirements for doing so, see\nsending Teams activity notifications.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const postTeamsTeamIdMicrosoftGraphUnarchive = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/microsoft.graph.unarchive',
    tags: ['teams.Actions'],
    summary: 'Invoke action unarchive',
    description:
      "Restore an archived team. This restores users' ability to send messages and edit the team, abiding by tenant and team settings. Teams are archived using the archive API. Unarchiving is an async operation. A team is unarchived once the async operation completes successfully, which may occur subsequent to a response from this API.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdOperations = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/operations',
    tags: ['teams.teamsAsyncOperation'],
    summary: 'Get operations from teams',
    description: 'The async operations that ran or are running on this team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'attemptsCount',
              'attemptsCount desc',
              'createdDateTime',
              'createdDateTime desc',
              'error',
              'error desc',
              'lastActionDateTime',
              'lastActionDateTime desc',
              'operationType',
              'operationType desc',
              'status',
              'status desc',
              'targetResourceId',
              'targetResourceId desc',
              'targetResourceLocation',
              'targetResourceLocation desc',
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
              'attemptsCount',
              'createdDateTime',
              'error',
              'lastActionDateTime',
              'operationType',
              'status',
              'targetResourceId',
              'targetResourceLocation',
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

export const postTeamsTeamIdOperations = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/operations',
    tags: ['teams.teamsAsyncOperation'],
    summary: 'Create new navigation property to operations for teams',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdOperationsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/operations/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdOperationsTeamsAsyncOperationId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/operations/{teamsAsyncOperation-id}',
    tags: ['teams.teamsAsyncOperation'],
    summary: 'Get operations from teams',
    description: 'The async operations that ran or are running on this team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'teamsAsyncOperation-id': v.string(),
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
              'attemptsCount',
              'createdDateTime',
              'error',
              'lastActionDateTime',
              'operationType',
              'status',
              'targetResourceId',
              'targetResourceLocation',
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

export const deleteTeamsTeamIdOperationsTeamsAsyncOperationId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/operations/{teamsAsyncOperation-id}',
    tags: ['teams.teamsAsyncOperation'],
    summary: 'Delete navigation property operations for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'teamsAsyncOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdOperationsTeamsAsyncOperationId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/operations/{teamsAsyncOperation-id}',
    tags: ['teams.teamsAsyncOperation'],
    summary: 'Update the navigation property operations in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'teamsAsyncOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPhoto = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/photo',
    tags: ['teams.profilePhoto'],
    summary: 'Get photo from teams',
    description: 'The profile photo for the team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
          v.array(v.picklist(['id', 'height', 'width'])),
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

export const deleteTeamsTeamIdPhoto = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/photo',
    tags: ['teams.profilePhoto'],
    summary: 'Delete navigation property photo for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdPhoto = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/photo',
    tags: ['teams.profilePhoto'],
    summary: 'Update the navigation property photo in teams',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPhotoValue = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/photo/$value',
    tags: ['teams.profilePhoto'],
    summary: 'Get media content for the navigation property photo from teams',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsTeamIdPhotoValue = os
  .route({
    method: 'PUT',
    path: '/teams/{team-id}/photo/$value',
    tags: ['teams.profilePhoto'],
    summary: 'Update media content for the navigation property photo in teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannel = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel',
    tags: ['teams.channel'],
    summary: 'Get primaryChannel',
    description: 'Get the default channel, **General**, of a team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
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
            v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdPrimaryChannel = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/primaryChannel',
    tags: ['teams.channel'],
    summary: 'Delete navigation property primaryChannel for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdPrimaryChannel = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/primaryChannel',
    tags: ['teams.channel'],
    summary: 'Update the navigation property primaryChannel in teams',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelFilesFolder = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/filesFolder',
    tags: ['teams.channel'],
    summary: 'Get filesFolder',
    description: 'Get the metadata for the location where the files of a channel are stored. ',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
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
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelFilesFolderContent = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/filesFolder/content',
    tags: ['teams.channel'],
    summary: 'Get content for the navigation property filesFolder from teams',
    description: 'The content stream, if the item represents a file.',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsTeamIdPrimaryChannelFilesFolderContent = os
  .route({
    method: 'PUT',
    path: '/teams/{team-id}/primaryChannel/filesFolder/content',
    tags: ['teams.channel'],
    summary: 'Update content for the navigation property filesFolder in teams',
    description: 'The content stream, if the item represents a file.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMembers = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/members',
    tags: ['teams.channel'],
    summary: 'List members of a channel',
    description:
      'Retrieve a list of conversationMembers from a channel. This method supports federation. Only a user who is a member of the shared channel can retrieve the channel member list.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const postTeamsTeamIdPrimaryChannelMembers = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/primaryChannel/members',
    tags: ['teams.channel'],
    summary: 'Add conversationMember',
    description: 'Add a conversationMember to a channel.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMembersCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/members/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdPrimaryChannelMembersMicrosoftGraphAdd = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/primaryChannel/members/microsoft.graph.add',
    tags: ['teams.Actions'],
    summary: 'Invoke action add',
    description:
      "Add multiple members in a single request to a team. The response provides details about which memberships could and couldn't be created.",
    successStatus: 201,
  })
  .input(
    v.object({
      'team-id': v.string(),
      values: v.optional(
        v.array(v.union([MicrosoftGraphConversationMemberSchema, v.nullable(v.object({}))])),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMembersConversationMemberId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/members/{conversationMember-id}',
    tags: ['teams.channel'],
    summary: 'Get members from teams',
    description: 'A collection of membership records associated with the channel.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const deleteTeamsTeamIdPrimaryChannelMembersConversationMemberId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/primaryChannel/members/{conversationMember-id}',
    tags: ['teams.channel'],
    summary: 'Delete navigation property members for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'conversationMember-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdPrimaryChannelMembersConversationMemberId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/primaryChannel/members/{conversationMember-id}',
    tags: ['teams.channel'],
    summary: 'Update the navigation property members in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'conversationMember-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMessages = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/messages',
    tags: ['teams.channel'],
    summary: 'List channel messages',
    description:
      'Retrieve the list of messages (without the replies) in a channel of a team.  To get the replies for a message, call the list message replies or the get message reply API.  This method supports federation. To list channel messages in application context, the request must be made from the tenant that the channel owner belongs to (represented by the **tenantId** property on the channel).',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const postTeamsTeamIdPrimaryChannelMessages = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/primaryChannel/messages',
    tags: ['teams.channel'],
    summary: 'Send chatMessage in a channel or a chat',
    description: 'Send a new chatMessage in the specified channel or a chat.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMessagesCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/messages/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMessagesMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/messages/microsoft.graph.delta()',
    tags: ['teams.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const getTeamsTeamIdPrimaryChannelMessagesChatMessageId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}',
    tags: ['teams.channel'],
    summary: 'Get messages from teams',
    description:
      'A collection of all the messages in the channel. A navigation property. Nullable.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const deleteTeamsTeamIdPrimaryChannelMessagesChatMessageId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}',
    tags: ['teams.channel'],
    summary: 'Delete navigation property messages for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'chatMessage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdPrimaryChannelMessagesChatMessageId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}',
    tags: ['teams.channel'],
    summary: 'Update the navigation property messages in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'chatMessage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents',
    tags: ['teams.channel'],
    summary: 'List hostedContents',
    description:
      'Retrieve the list of chatMessageHostedContent objects from a message. This API only lists the hosted content objects. To get the content bytes, see get chatmessage hosted content',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const postTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents',
    tags: ['teams.channel'],
    summary: 'Create new navigation property to hostedContents for teams',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string(), 'chatMessage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'chatMessage-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['teams.channel'],
      summary: 'Get hostedContents from teams',
      description:
        'Content in a message hosted by Microsoft Teams - for example, images or code snippets.',
    })
    .input(
      v.object({
        'team-id': v.string(),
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

export const deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'DELETE',
      path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['teams.channel'],
      summary: 'Delete navigation property hostedContents for teams',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessageHostedContent-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'PATCH',
      path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['teams.channel'],
      summary: 'Update the navigation property hostedContents in teams',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessageHostedContent-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphSoftDelete = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/microsoft.graph.softDelete',
    tags: ['teams.Actions'],
    summary: 'Invoke action softDelete',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'chatMessage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphUndoSoftDelete = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/microsoft.graph.undoSoftDelete',
    tags: ['teams.Actions'],
    summary: 'Invoke action undoSoftDelete',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'chatMessage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies',
    tags: ['teams.channel'],
    summary: 'List replies',
    description:
      'List all the replies to a message in a channel of a team. This method lists only the replies of the specified message, if any. To get the message itself, simply call get channel message.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const postTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies',
    tags: ['teams.channel'],
    summary: 'Send replies to a message in a channel',
    description: 'Send a new reply to a chatMessage in a specified channel.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string(), 'chatMessage-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'chatMessage-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/microsoft.graph.delta()',
    tags: ['teams.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1 = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}',
    tags: ['teams.channel'],
    summary: 'Get replies from teams',
    description: 'Replies for a specified message. Supports $expand for channel messages.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1 = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}',
    tags: ['teams.channel'],
    summary: 'Delete navigation property replies for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessage-id1': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1 = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}',
    tags: ['teams.channel'],
    summary: 'Update the navigation property replies in teams',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'chatMessage-id': v.string(),
      'chatMessage-id1': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents',
      tags: ['teams.channel'],
      summary: 'List hostedContents',
      description:
        'Retrieve the list of chatMessageHostedContent objects from a message. This API only lists the hosted content objects. To get the content bytes, see get chatmessage hosted content',
    })
    .input(
      v.object({
        'team-id': v.string(),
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

export const postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents =
  os
    .route({
      method: 'POST',
      path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents',
      tags: ['teams.channel'],
      summary: 'Create new navigation property to hostedContents for teams',
      successStatus: 201,
    })
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['teams.channel'],
      summary: 'Get hostedContents from teams',
      description:
        'Content in a message hosted by Microsoft Teams - for example, images or code snippets.',
    })
    .input(
      v.object({
        'team-id': v.string(),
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

export const deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'DELETE',
      path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['teams.channel'],
      summary: 'Delete navigation property hostedContents for teams',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        'chatMessageHostedContent-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId =
  os
    .route({
      method: 'PATCH',
      path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}',
      tags: ['teams.channel'],
      summary: 'Update the navigation property hostedContents in teams',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        'chatMessageHostedContent-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete =
  os
    .route({
      method: 'POST',
      path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.softDelete',
      tags: ['teams.Actions'],
      summary: 'Invoke action softDelete',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete =
  os
    .route({
      method: 'POST',
      path: '/teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.undoSoftDelete',
      tags: ['teams.Actions'],
      summary: 'Invoke action undoSoftDelete',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdPrimaryChannelMicrosoftGraphCompleteMigration = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/primaryChannel/microsoft.graph.completeMigration',
    tags: ['teams.Actions'],
    summary: 'Invoke action completeMigration',
    description:
      'Complete the message migration process by removing `migration mode` from a channel in a team. `Migration mode` is a special state that prevents certain operations, like sending messages and adding members, during the data migration process. After a **completeMigration** request is made, you cannot import additional messages into the team. You can add members to the team after the request returns a successful response.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName =
  os
    .route({
      method: 'GET',
      path: "/teams/{team-id}/primaryChannel/microsoft.graph.doesUserHaveAccess(userId='@userId',tenantId='@tenantId',userPrincipalName='@userPrincipalName')",
      tags: ['teams.Functions'],
      summary: 'Invoke function doesUserHaveAccess',
    })
    .input(
      v.object({
        'team-id': v.string(),
        userId: v.optional(v.nullable(v.string())),
        tenantId: v.optional(v.nullable(v.string())),
        userPrincipalName: v.optional(v.nullable(v.string())),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdPrimaryChannelMicrosoftGraphProvisionEmail = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/primaryChannel/microsoft.graph.provisionEmail',
    tags: ['teams.Actions'],
    summary: 'Invoke action provisionEmail',
    description:
      "Provision an email address for a channel. Microsoft Teams doesn't automatically provision an email address for a **channel** by default. To have Teams provision an email address, you can call **provisionEmail**, or through the Teams user interface, select **Get email address**, which triggers Teams to generate an email address if it has not already provisioned one. To remove the email address of a **channel**, use the removeEmail method.",
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdPrimaryChannelMicrosoftGraphRemoveEmail = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/primaryChannel/microsoft.graph.removeEmail',
    tags: ['teams.Actions'],
    summary: 'Invoke action removeEmail',
    description:
      'Remove the email address of a channel. You can remove an email address only if it was provisioned using the provisionEmail method or through the Microsoft Teams client.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelSharedWithTeams = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/sharedWithTeams',
    tags: ['teams.channel'],
    summary: 'List sharedWithChannelTeamInfo',
    description:
      'Get the list of teams that has been shared a specified channel. This operation is allowed only for channels with a **membershipType** value of `shared`.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'tenantId',
              'tenantId desc',
              'isHostTeam',
              'isHostTeam desc',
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
            v.picklist(['id', 'displayName', 'tenantId', 'isHostTeam', 'team', 'allowedMembers']),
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
          v.array(v.picklist(['*', 'team', 'allowedMembers'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdPrimaryChannelSharedWithTeams = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/primaryChannel/sharedWithTeams',
    tags: ['teams.channel'],
    summary: 'Create new navigation property to sharedWithTeams for teams',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelSharedWithTeamsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/sharedWithTeams/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/sharedWithTeams/{sharedWithChannelTeamInfo-id}',
    tags: ['teams.channel'],
    summary: 'Get sharedWithTeams from teams',
    description: 'A collection of teams with which a channel is shared.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'sharedWithChannelTeamInfo-id': v.string(),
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
            v.picklist(['id', 'displayName', 'tenantId', 'isHostTeam', 'team', 'allowedMembers']),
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
          v.array(v.picklist(['*', 'team', 'allowedMembers'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/primaryChannel/sharedWithTeams/{sharedWithChannelTeamInfo-id}',
    tags: ['teams.channel'],
    summary: 'Delete navigation property sharedWithTeams for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'sharedWithChannelTeamInfo-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/primaryChannel/sharedWithTeams/{sharedWithChannelTeamInfo-id}',
    tags: ['teams.channel'],
    summary: 'Update the navigation property sharedWithTeams in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'sharedWithChannelTeamInfo-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/primaryChannel/sharedWithTeams/{sharedWithChannelTeamInfo-id}/allowedMembers',
      tags: ['teams.channel'],
      summary: 'List allowedMembers',
      description:
        'Get the list of conversationMembers who can access a shared channel. This method does not return the following conversationMembers from the team:\n- Users with `Guest` role\n- Users who are externally authenticated in the tenant',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'sharedWithChannelTeamInfo-id': v.string(),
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

export const getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/primaryChannel/sharedWithTeams/{sharedWithChannelTeamInfo-id}/allowedMembers/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'sharedWithChannelTeamInfo-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId =
  os
    .route({
      method: 'GET',
      path: '/teams/{team-id}/primaryChannel/sharedWithTeams/{sharedWithChannelTeamInfo-id}/allowedMembers/{conversationMember-id}',
      tags: ['teams.channel'],
      summary: 'Get allowedMembers from teams',
      description: 'A collection of team members who have access to the shared channel.',
    })
    .input(
      v.object({
        'team-id': v.string(),
        'sharedWithChannelTeamInfo-id': v.string(),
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

export const getTeamsTeamIdPrimaryChannelTabs = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/tabs',
    tags: ['teams.channel'],
    summary: 'List tabs in channel',
    description: 'Retrieve the list of tabs in the specified channel within a team. ',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const postTeamsTeamIdPrimaryChannelTabs = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/primaryChannel/tabs',
    tags: ['teams.channel'],
    summary: 'Create new navigation property to tabs for teams',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelTabsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/tabs/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelTabsTeamsTabId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/tabs/{teamsTab-id}',
    tags: ['teams.channel'],
    summary: 'Get tabs from teams',
    description: 'A collection of all the tabs in the channel. A navigation property.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const deleteTeamsTeamIdPrimaryChannelTabsTeamsTabId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/primaryChannel/tabs/{teamsTab-id}',
    tags: ['teams.channel'],
    summary: 'Delete navigation property tabs for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'teamsTab-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdPrimaryChannelTabsTeamsTabId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/primaryChannel/tabs/{teamsTab-id}',
    tags: ['teams.channel'],
    summary: 'Update the navigation property tabs in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'teamsTab-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrimaryChannelTabsTeamsTabIdTeamsApp = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/primaryChannel/tabs/{teamsTab-id}/teamsApp',
    tags: ['teams.channel'],
    summary: 'Get teamsApp from teams',
    description:
      'The application that is linked to the tab. This cannot be changed after tab creation.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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

export const getTeamsTeamIdSchedule = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule',
    tags: ['teams.schedule'],
    summary: 'Get schedule',
    description:
      'Retrieve the properties and relationships of a schedule object. The schedule creation process conforms to the One API guideline for resource based long running operations (RELO).\nWhen clients use the PUT method, if the schedule is provisioned, the operation updates the schedule; otherwise, the operation starts the schedule provisioning process in the background. During schedule provisioning, clients can use the GET method to get the schedule and look at the `provisionStatus` property for the current state of the provisioning. If the provisioning failed, clients can get additional information from the `provisionStatusCode` property. Clients can also inspect the configuration of the schedule.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'enabled',
              'offerShiftRequestsEnabled',
              'openShiftsEnabled',
              'provisionStatus',
              'provisionStatusCode',
              'swapShiftsRequestsEnabled',
              'timeClockEnabled',
              'timeOffRequestsEnabled',
              'timeZone',
              'workforceIntegrationIds',
              'offerShiftRequests',
              'openShiftChangeRequests',
              'openShifts',
              'schedulingGroups',
              'shifts',
              'swapShiftsChangeRequests',
              'timeOffReasons',
              'timeOffRequests',
              'timesOff',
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
              'offerShiftRequests',
              'openShiftChangeRequests',
              'openShifts',
              'schedulingGroups',
              'shifts',
              'swapShiftsChangeRequests',
              'timeOffReasons',
              'timeOffRequests',
              'timesOff',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsTeamIdSchedule = os
  .route({
    method: 'PUT',
    path: '/teams/{team-id}/schedule',
    tags: ['teams.schedule'],
    summary: 'Update the navigation property schedule in teams',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdSchedule = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/schedule',
    tags: ['teams.schedule'],
    summary: 'Delete navigation property schedule for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdScheduleMicrosoftGraphShare = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/schedule/microsoft.graph.share',
    tags: ['teams.Actions'],
    summary: 'Invoke action share',
    description:
      'Share a schedule time range with schedule members.\nMake the collections of shift, openshift and timeOff items in the specified time range of the schedule viewable by the specified team members, including employees and managers.\nEach shift, openshift and timeOff instance in a schedule supports a draft version and a shared version of the item. The draft version is viewable by only managers, and the shared version is viewable by employees and managers. For each shift, openshift and timeOff instance in the specified time range, the share action updates the shared version from the draft version, so that in addition to managers, employees can also view the most current information about the item. The **notifyTeam** parameter further specifies which employees can view the item.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'team-id': v.string(),
      endDateTime: v.optional(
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
      notifyTeam: v.optional(v.optional(v.nullable(v.boolean()), false)),
      startDateTime: v.optional(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleOfferShiftRequests = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/offerShiftRequests',
    tags: ['teams.schedule'],
    summary: 'List offerShiftRequest',
    description:
      'Retrieve the properties and relationships of all offerShiftRequest objects in a team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'assignedTo',
              'assignedTo desc',
              'managerActionDateTime',
              'managerActionDateTime desc',
              'managerActionMessage',
              'managerActionMessage desc',
              'managerUserId',
              'managerUserId desc',
              'senderDateTime',
              'senderDateTime desc',
              'senderMessage',
              'senderMessage desc',
              'senderUserId',
              'senderUserId desc',
              'state',
              'state desc',
              'recipientActionDateTime',
              'recipientActionDateTime desc',
              'recipientActionMessage',
              'recipientActionMessage desc',
              'recipientUserId',
              'recipientUserId desc',
              'senderShiftId',
              'senderShiftId desc',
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'recipientActionDateTime',
              'recipientActionMessage',
              'recipientUserId',
              'senderShiftId',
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

export const postTeamsTeamIdScheduleOfferShiftRequests = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/schedule/offerShiftRequests',
    tags: ['teams.schedule'],
    summary: 'Create new navigation property to offerShiftRequests for teams',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleOfferShiftRequestsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/offerShiftRequests/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/offerShiftRequests/{offerShiftRequest-id}',
    tags: ['teams.schedule'],
    summary: 'Get offerShiftRequests from teams',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'offerShiftRequest-id': v.string(),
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'recipientActionDateTime',
              'recipientActionMessage',
              'recipientUserId',
              'senderShiftId',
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

export const deleteTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/schedule/offerShiftRequests/{offerShiftRequest-id}',
    tags: ['teams.schedule'],
    summary: 'Delete navigation property offerShiftRequests for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'offerShiftRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/schedule/offerShiftRequests/{offerShiftRequest-id}',
    tags: ['teams.schedule'],
    summary: 'Update the navigation property offerShiftRequests in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'offerShiftRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleOpenShiftChangeRequests = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/openShiftChangeRequests',
    tags: ['teams.schedule'],
    summary: 'List openShiftChangeRequests',
    description: 'Retrieve a list of openShiftChangeRequest objects in a team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'assignedTo',
              'assignedTo desc',
              'managerActionDateTime',
              'managerActionDateTime desc',
              'managerActionMessage',
              'managerActionMessage desc',
              'managerUserId',
              'managerUserId desc',
              'senderDateTime',
              'senderDateTime desc',
              'senderMessage',
              'senderMessage desc',
              'senderUserId',
              'senderUserId desc',
              'state',
              'state desc',
              'openShiftId',
              'openShiftId desc',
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'openShiftId',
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

export const postTeamsTeamIdScheduleOpenShiftChangeRequests = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/schedule/openShiftChangeRequests',
    tags: ['teams.schedule'],
    summary: 'Create openShiftChangeRequest',
    description: 'Create instance of an openShiftChangeRequest object.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleOpenShiftChangeRequestsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/openShiftChangeRequests/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/openShiftChangeRequests/{openShiftChangeRequest-id}',
    tags: ['teams.schedule'],
    summary: 'Get openShiftChangeRequests from teams',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'openShiftChangeRequest-id': v.string(),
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'openShiftId',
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

export const deleteTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/schedule/openShiftChangeRequests/{openShiftChangeRequest-id}',
    tags: ['teams.schedule'],
    summary: 'Delete navigation property openShiftChangeRequests for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'openShiftChangeRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/schedule/openShiftChangeRequests/{openShiftChangeRequest-id}',
    tags: ['teams.schedule'],
    summary: 'Update the navigation property openShiftChangeRequests in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'openShiftChangeRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleOpenShifts = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/openShifts',
    tags: ['teams.schedule'],
    summary: 'List openShifts',
    description: 'List openShift objects in a team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'draftOpenShift',
              'draftOpenShift desc',
              'schedulingGroupId',
              'schedulingGroupId desc',
              'sharedOpenShift',
              'sharedOpenShift desc',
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'draftOpenShift',
              'schedulingGroupId',
              'sharedOpenShift',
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

export const postTeamsTeamIdScheduleOpenShifts = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/schedule/openShifts',
    tags: ['teams.schedule'],
    summary: 'Create new navigation property to openShifts for teams',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleOpenShiftsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/openShifts/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleOpenShiftsOpenShiftId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/openShifts/{openShift-id}',
    tags: ['teams.schedule'],
    summary: 'Get openShifts from teams',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'openShift-id': v.string(),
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'draftOpenShift',
              'schedulingGroupId',
              'sharedOpenShift',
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

export const deleteTeamsTeamIdScheduleOpenShiftsOpenShiftId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/schedule/openShifts/{openShift-id}',
    tags: ['teams.schedule'],
    summary: 'Delete navigation property openShifts for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'openShift-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdScheduleOpenShiftsOpenShiftId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/schedule/openShifts/{openShift-id}',
    tags: ['teams.schedule'],
    summary: 'Update the navigation property openShifts in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'openShift-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleSchedulingGroups = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/schedulingGroups',
    tags: ['teams.schedule'],
    summary: 'List scheduleGroups',
    description: 'Get the list of schedulingGroups in this schedule.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'displayName',
              'displayName desc',
              'isActive',
              'isActive desc',
              'userIds',
              'userIds desc',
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'displayName',
              'isActive',
              'userIds',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdScheduleSchedulingGroups = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/schedule/schedulingGroups',
    tags: ['teams.schedule'],
    summary: 'Create schedulingGroup',
    description: 'Create a new schedulingGroup.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleSchedulingGroupsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/schedulingGroups/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/schedulingGroups/{schedulingGroup-id}',
    tags: ['teams.schedule'],
    summary: 'Get schedulingGroups from teams',
    description: 'The logical grouping of users in the schedule (usually by role).',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'schedulingGroup-id': v.string(),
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'displayName',
              'isActive',
              'userIds',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/schedule/schedulingGroups/{schedulingGroup-id}',
    tags: ['teams.schedule'],
    summary: 'Delete navigation property schedulingGroups for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'schedulingGroup-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/schedule/schedulingGroups/{schedulingGroup-id}',
    tags: ['teams.schedule'],
    summary: 'Update the navigation property schedulingGroups in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'schedulingGroup-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleShifts = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/shifts',
    tags: ['teams.schedule'],
    summary: 'List shifts',
    description: 'Get the list of shift instances in a schedule.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'draftShift',
              'draftShift desc',
              'schedulingGroupId',
              'schedulingGroupId desc',
              'sharedShift',
              'sharedShift desc',
              'userId',
              'userId desc',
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'draftShift',
              'schedulingGroupId',
              'sharedShift',
              'userId',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdScheduleShifts = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/schedule/shifts',
    tags: ['teams.schedule'],
    summary: 'Create shift',
    description:
      'Create a new shift instance in a schedule. The duration of a shift cannot be less than 1 minute or longer than 24 hours.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleShiftsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/shifts/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleShiftsShiftId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/shifts/{shift-id}',
    tags: ['teams.schedule'],
    summary: 'Get shifts from teams',
    description: 'The shifts in the schedule.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'shift-id': v.string(),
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'draftShift',
              'schedulingGroupId',
              'sharedShift',
              'userId',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdScheduleShiftsShiftId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/schedule/shifts/{shift-id}',
    tags: ['teams.schedule'],
    summary: 'Delete navigation property shifts for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'shift-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdScheduleShiftsShiftId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/schedule/shifts/{shift-id}',
    tags: ['teams.schedule'],
    summary: 'Update the navigation property shifts in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'shift-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleSwapShiftsChangeRequests = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/swapShiftsChangeRequests',
    tags: ['teams.schedule'],
    summary: 'List swapShiftsChangeRequest',
    description: 'Retrieve a list of swapShiftsChangeRequest objects in the team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'assignedTo',
              'assignedTo desc',
              'managerActionDateTime',
              'managerActionDateTime desc',
              'managerActionMessage',
              'managerActionMessage desc',
              'managerUserId',
              'managerUserId desc',
              'senderDateTime',
              'senderDateTime desc',
              'senderMessage',
              'senderMessage desc',
              'senderUserId',
              'senderUserId desc',
              'state',
              'state desc',
              'recipientActionDateTime',
              'recipientActionDateTime desc',
              'recipientActionMessage',
              'recipientActionMessage desc',
              'recipientUserId',
              'recipientUserId desc',
              'senderShiftId',
              'senderShiftId desc',
              'recipientShiftId',
              'recipientShiftId desc',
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'recipientActionDateTime',
              'recipientActionMessage',
              'recipientUserId',
              'senderShiftId',
              'recipientShiftId',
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

export const postTeamsTeamIdScheduleSwapShiftsChangeRequests = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/schedule/swapShiftsChangeRequests',
    tags: ['teams.schedule'],
    summary: 'Create swapShiftsChangeRequest',
    description: 'Create an instance of a swapShiftsChangeRequest object.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleSwapShiftsChangeRequestsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/swapShiftsChangeRequests/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/swapShiftsChangeRequests/{swapShiftsChangeRequest-id}',
    tags: ['teams.schedule'],
    summary: 'Get swapShiftsChangeRequests from teams',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'swapShiftsChangeRequest-id': v.string(),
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'recipientActionDateTime',
              'recipientActionMessage',
              'recipientUserId',
              'senderShiftId',
              'recipientShiftId',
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

export const deleteTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/schedule/swapShiftsChangeRequests/{swapShiftsChangeRequest-id}',
    tags: ['teams.schedule'],
    summary: 'Delete navigation property swapShiftsChangeRequests for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'swapShiftsChangeRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/schedule/swapShiftsChangeRequests/{swapShiftsChangeRequest-id}',
    tags: ['teams.schedule'],
    summary: 'Update the navigation property swapShiftsChangeRequests in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'swapShiftsChangeRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleTimeOffReasons = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/timeOffReasons',
    tags: ['teams.schedule'],
    summary: 'List timeOffReasons',
    description: 'Get the list of timeOffReasons in a schedule.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'displayName',
              'displayName desc',
              'iconType',
              'iconType desc',
              'isActive',
              'isActive desc',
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'displayName',
              'iconType',
              'isActive',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdScheduleTimeOffReasons = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/schedule/timeOffReasons',
    tags: ['teams.schedule'],
    summary: 'Create timeOffReason',
    description: 'Create a new timeOffReason.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleTimeOffReasonsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/timeOffReasons/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/timeOffReasons/{timeOffReason-id}',
    tags: ['teams.schedule'],
    summary: 'Get timeOffReasons from teams',
    description: 'The set of reasons for a time off in the schedule.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'timeOffReason-id': v.string(),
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'displayName',
              'iconType',
              'isActive',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/schedule/timeOffReasons/{timeOffReason-id}',
    tags: ['teams.schedule'],
    summary: 'Delete navigation property timeOffReasons for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'timeOffReason-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/schedule/timeOffReasons/{timeOffReason-id}',
    tags: ['teams.schedule'],
    summary: 'Update the navigation property timeOffReasons in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'timeOffReason-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleTimeOffRequests = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/timeOffRequests',
    tags: ['teams.schedule'],
    summary: 'List timeOffRequest',
    description: 'Retrieve a list of timeOffRequest objects in the team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'assignedTo',
              'assignedTo desc',
              'managerActionDateTime',
              'managerActionDateTime desc',
              'managerActionMessage',
              'managerActionMessage desc',
              'managerUserId',
              'managerUserId desc',
              'senderDateTime',
              'senderDateTime desc',
              'senderMessage',
              'senderMessage desc',
              'senderUserId',
              'senderUserId desc',
              'state',
              'state desc',
              'endDateTime',
              'endDateTime desc',
              'startDateTime',
              'startDateTime desc',
              'timeOffReasonId',
              'timeOffReasonId desc',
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'endDateTime',
              'startDateTime',
              'timeOffReasonId',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdScheduleTimeOffRequests = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/schedule/timeOffRequests',
    tags: ['teams.schedule'],
    summary: 'Create new navigation property to timeOffRequests for teams',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleTimeOffRequestsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/timeOffRequests/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/timeOffRequests/{timeOffRequest-id}',
    tags: ['teams.schedule'],
    summary: 'Get timeOffRequests from teams',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'timeOffRequest-id': v.string(),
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'endDateTime',
              'startDateTime',
              'timeOffReasonId',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/schedule/timeOffRequests/{timeOffRequest-id}',
    tags: ['teams.schedule'],
    summary: 'Delete navigation property timeOffRequests for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'timeOffRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/schedule/timeOffRequests/{timeOffRequest-id}',
    tags: ['teams.schedule'],
    summary: 'Update the navigation property timeOffRequests in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'timeOffRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleTimesOff = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/timesOff',
    tags: ['teams.schedule'],
    summary: 'List timesOff',
    description: 'Get the list of timeOff instances in a schedule.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'draftTimeOff',
              'draftTimeOff desc',
              'sharedTimeOff',
              'sharedTimeOff desc',
              'userId',
              'userId desc',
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'draftTimeOff',
              'sharedTimeOff',
              'userId',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdScheduleTimesOff = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/schedule/timesOff',
    tags: ['teams.schedule'],
    summary: 'Create timeOff',
    description: 'Create a new timeOff instance in a schedule.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleTimesOffCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/timesOff/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdScheduleTimesOffTimeOffId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/schedule/timesOff/{timeOff-id}',
    tags: ['teams.schedule'],
    summary: 'Get timesOff from teams',
    description: 'The instances of times off in the schedule.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'timeOff-id': v.string(),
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'draftTimeOff',
              'sharedTimeOff',
              'userId',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdScheduleTimesOffTimeOffId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/schedule/timesOff/{timeOff-id}',
    tags: ['teams.schedule'],
    summary: 'Delete navigation property timesOff for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'timeOff-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdScheduleTimesOffTimeOffId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/schedule/timesOff/{timeOff-id}',
    tags: ['teams.schedule'],
    summary: 'Update the navigation property timesOff in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'timeOff-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdTags = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/tags',
    tags: ['teams.teamworkTag'],
    summary: 'List teamworkTags',
    description: 'Get a list of the tag objects and their properties.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'memberCount',
              'memberCount desc',
              'tagType',
              'tagType desc',
              'teamId',
              'teamId desc',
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
              'description',
              'displayName',
              'memberCount',
              'tagType',
              'teamId',
              'members',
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
          v.array(v.picklist(['*', 'members'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdTags = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/tags',
    tags: ['teams.teamworkTag'],
    summary: 'Create teamworkTag',
    description: 'Create a standard tag for members in a team.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdTagsCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/tags/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdTagsTeamworkTagId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/tags/{teamworkTag-id}',
    tags: ['teams.teamworkTag'],
    summary: 'Get tags from teams',
    description: 'The tags associated with the team.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'teamworkTag-id': v.string(),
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
              'description',
              'displayName',
              'memberCount',
              'tagType',
              'teamId',
              'members',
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
          v.array(v.picklist(['*', 'members'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdTagsTeamworkTagId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/tags/{teamworkTag-id}',
    tags: ['teams.teamworkTag'],
    summary: 'Delete navigation property tags for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'team-id': v.string(), 'teamworkTag-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdTagsTeamworkTagId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/tags/{teamworkTag-id}',
    tags: ['teams.teamworkTag'],
    summary: 'Update the navigation property tags in teams',
  })
  .input(v.object({ 'team-id': v.string(), 'teamworkTag-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdTagsTeamworkTagIdMembers = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/tags/{teamworkTag-id}/members',
    tags: ['teams.teamworkTag'],
    summary: 'List members in a teamworkTag',
    description: 'Get a list of the members of a standard tag in a team and their properties.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'teamworkTag-id': v.string(),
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
              'tenantId',
              'tenantId desc',
              'userId',
              'userId desc',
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
          v.array(v.picklist(['id', 'displayName', 'tenantId', 'userId'])),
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

export const postTeamsTeamIdTagsTeamworkTagIdMembers = os
  .route({
    method: 'POST',
    path: '/teams/{team-id}/tags/{teamworkTag-id}/members',
    tags: ['teams.teamworkTag'],
    summary: 'Create teamworkTagMember',
    description: 'Create a new teamworkTagMember object in a team.',
    successStatus: 201,
  })
  .input(v.object({ 'team-id': v.string(), 'teamworkTag-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdTagsTeamworkTagIdMembersCount = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/tags/{teamworkTag-id}/members/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'teamworkTag-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/tags/{teamworkTag-id}/members/{teamworkTagMember-id}',
    tags: ['teams.teamworkTag'],
    summary: 'Get members from teams',
    description: 'Users assigned to the tag.',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'teamworkTag-id': v.string(),
      'teamworkTagMember-id': v.string(),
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
          v.array(v.picklist(['id', 'displayName', 'tenantId', 'userId'])),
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

export const deleteTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId = os
  .route({
    method: 'DELETE',
    path: '/teams/{team-id}/tags/{teamworkTag-id}/members/{teamworkTagMember-id}',
    tags: ['teams.teamworkTag'],
    summary: 'Delete navigation property members for teams',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'teamworkTag-id': v.string(),
      'teamworkTagMember-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId = os
  .route({
    method: 'PATCH',
    path: '/teams/{team-id}/tags/{teamworkTag-id}/members/{teamworkTagMember-id}',
    tags: ['teams.teamworkTag'],
    summary: 'Update the navigation property members in teams',
  })
  .input(
    v.object({
      'team-id': v.string(),
      'teamworkTag-id': v.string(),
      'teamworkTagMember-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdTemplate = os
  .route({
    method: 'GET',
    path: '/teams/{team-id}/template',
    tags: ['teams.teamsTemplate'],
    summary: 'Get template from teams',
    description: 'The template this team was created from. See available templates.',
  })
  .input(
    v.object({
      'team-id': v.string(),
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
          v.array(v.literal('id')),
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
