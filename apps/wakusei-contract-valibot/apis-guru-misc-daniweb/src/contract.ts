import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  EndpointDeleteGroupsIDMembershipsSchema,
  EndpointDeleteGroupsMessagesIDSchema,
  EndpointDeletePositionsIDSchema,
  EndpointDeleteWebhooksIDSchema,
  EndpointGetAppsIDSchema,
  EndpointGetAppsSchema,
  EndpointGetAudiencesIDSchema,
  EndpointGetAudiencesSchema,
  EndpointGetAutocompletesSchema,
  EndpointGetConversationsIDMessagesSchema,
  EndpointGetConversationsIDSchema,
  EndpointGetConversationsIDStatusesSchema,
  EndpointGetConversationsStatusesSchema,
  EndpointGetGroupsIDMembershipsSchema,
  EndpointGetGroupsIDMessagesSchema,
  EndpointGetGroupsIDSchema,
  EndpointGetGroupsIDStatusesSchema,
  EndpointGetGroupsMessagesIDMetadataCollectionsSchema,
  EndpointGetGroupsMessagesIDMetadataSchema,
  EndpointGetGroupsMessagesIDSchema,
  EndpointGetGroupsSchema,
  EndpointGetGroupsStatusesSchema,
  EndpointGetIndustriesSchema,
  EndpointGetMarkdownEmoticonsSchema,
  EndpointGetMessagesIDMetadataCollectionsSchema,
  EndpointGetMessagesIDMetadataSchema,
  EndpointGetMessagesIDSchema,
  EndpointGetUsers2Schema,
  EndpointGetUsersIDGroupsMessagesSchema,
  EndpointGetUsersIDGroupsSchema,
  EndpointGetUsersIDMetadataCollectionsSchema,
  EndpointGetUsersIDMetadataSchema,
  EndpointGetUsersIDPositionsSchema,
  EndpointGetUsersIDSchema,
  EndpointGetUsersIDSynergiesSchema,
  EndpointGetUsersNearbySchema,
  EndpointGetUsersSchema,
  EndpointGetWebhooksSchema,
  EndpointPatchConversationsIDStatusesSchema,
  EndpointPatchGroupsIDMembershipsSchema,
  EndpointPatchGroupsIDSchema,
  EndpointPatchPositionsIDSchema,
  EndpointPatchUsersIDSynergiesSchema,
  EndpointPatchUsersSchema,
  EndpointPostAudiencesIDMembershipsSchema,
  EndpointPostConversationsIDMessagesSchema,
  EndpointPostConversationsIDSchedulesSchema,
  EndpointPostConversationsIDSearchesSchema,
  EndpointPostConversationsSchedulesSchema,
  EndpointPostConversationsSearchesSchema,
  EndpointPostGroupsIDMembershipsSchema,
  EndpointPostGroupsIDMessagesSchema,
  EndpointPostGroupsIDSchedulesSchema,
  EndpointPostGroupsMessagesIDMetadataSchema,
  EndpointPostGroupsMessagesMetadataFiltersSchema,
  EndpointPostGroupsSchedulesSchema,
  EndpointPostGroupsSchema,
  EndpointPostMarkdownSchema,
  EndpointPostMessagesIDMetadataSchema,
  EndpointPostMessagesMetadataFiltersSchema,
  EndpointPostPositionsSchema,
  EndpointPostUsersIDMessagesSchema,
  EndpointPostUsersIDMetadataSchema,
  EndpointPostUsersInvitesSchema,
  EndpointPostUsersMetadataFiltersSchema,
  EndpointPostUsersSearchesSchema,
  EndpointPostWebhooksSchema,
} from './components'

export const contract = {
  getApps: oc
    .route({
      method: 'GET',
      path: '/apps',
      tags: ['apps'],
      description: 'Fetch all Daniapps that are currently in production mode.',
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetAppsSchema),
  getAppsID: oc
    .route({
      method: 'GET',
      path: '/apps/{ID}',
      tags: ['apps'],
      description: 'Fetch an array of Daniapps that are currently in production mode.',
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetAppsIDSchema),
  getAudiences: oc
    .route({
      method: 'GET',
      path: '/audiences',
      tags: ['audiences'],
      description:
        "Fetch all Daniapp audience segments that comprise the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetAudiencesSchema),
  getAudiencesID: oc
    .route({
      method: 'GET',
      path: '/audiences/{ID}',
      tags: ['audiences'],
      description:
        "Fetch an array of Daniapp audience segments that comprise the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetAudiencesIDSchema),
  postAudiencesIDMemberships: oc
    .route({
      method: 'POST',
      path: '/audiences/{ID}/memberships',
      tags: ['audiences'],
      description:
        "Create a membership record for the OAuth'ed end-user based on the current audience segment/bubble combination.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPostAudiencesIDMembershipsSchema),
  getAutocompletes: oc
    .route({
      method: 'GET',
      path: '/autocompletes',
      tags: ['autocompletes'],
      description:
        "Retrieve an array of names and locations, filtered by category, that begin with the query string passed in. Ideally used for search autocomplete dropdowns, as the search functionality filters against name and location. The four potential categories are: `conversations` for names of users you are in existing conversations with; `matches` for names of users you have previously skipped over; `people` for names of all other users; `locations` for locations of users. Only users and their locations who exist with the current access token's bubble are considered.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        query: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    )
    .output(EndpointGetAutocompletesSchema),
  postConversationsSchedules: oc
    .route({
      method: 'POST',
      path: '/conversations/schedules',
      tags: ['conversations'],
      description:
        "Paginated report of information about messages contributed by conversation and date. Only conversations that exist within the current access token's bubble are considered in the calculations. Optionally roll up all conversations to retrieve one record per date. Optionally specify a date formatted as YYYY-MM-DD to retrieve information just from the single date, along with additional navigational information, which is useful when generating a transcript for a single day and wanting to reference the previous and next days there were messages.",
      successDescription: 'Valid Response',
    })
    .output(EndpointPostConversationsSchedulesSchema),
  postConversationsSearches: oc
    .route({
      method: 'POST',
      path: '/conversations/searches',
      tags: ['conversations'],
      description:
        'Fetch messages authored from within the current bubble that match a query string passed in as a search parameter along with their relevancy score.',
      successDescription: 'Valid Response',
    })
    .output(EndpointPostConversationsSearchesSchema),
  getConversationsStatuses: oc
    .route({
      method: 'GET',
      path: '/conversations/statuses',
      tags: ['conversations'],
      description:
        "Retrieve conversations that you are participating in with users who exists within the same bubble, along with your current relationship with the conversations. The user_a / user_b properties of the conversation are populated with as much data as is available if the user is not you. If the user is you, only the id field is populated. There is a separate status endpoint to retrieve relationship information for individual conversations. Optionally filter: 'new' to only show conversations with messages you haven't yet seen; 'introductions' to only show conversations where users have introduced themselves to you but nothing more; 'unreplied' to only show conversations where you have introduced yourself to other users but nothing more; 'notifications' to show all conversations where the other user was the last person to message. Optionally only show conversations engaging within the existing access token's bubble. This report is limited to your ~500-1000 most recently active conversations you've engaged in within current the access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        filter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.picklist(['new', 'introductions', 'unreplied', 'notifications']),
          ),
        ),
        include_archived: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        bubbled: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetConversationsStatusesSchema),
  getConversationsID: oc
    .route({
      method: 'GET',
      path: '/conversations/{ID}',
      tags: ['conversations'],
      description:
        "Fetch an array of conversations. You can only retrieve conversations with users who exist within the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetConversationsIDSchema),
  getConversationsIDMessages: oc
    .route({
      method: 'GET',
      path: '/conversations/{ID}/messages',
      tags: ['conversations'],
      description:
        "Retrieve the last {limit} messages in the conversation, provided the conversations exist within the current access token's bubble. If a timeout is 0 or greater, the batch is sorted oldest first. Otherwise, if timeout is a negative number, the transcript is paginated and sorted newest first. Specify a timeout for long polling (which delays the server sending back results for up to n seconds or until results are available, whichever comes first), or default to 0 for immediate results. Optionally record your status as online along with sharing the latest message you've seen with the other conversation participant. Optionally specify a gt_message_id to retrieve only messages with an ID greater than that specified (such as greater than the latest message ID received in the last poll). Optionally only poll for messages authored by the other person in the conversation, and echo messages authored by you when sending, for a perceived increase in performance. Optionally only retrieve messages that were posted from within the current access token's bubble. Optionally specify a date formatted as YYYY-MM-DD to retrieve a transcript of messages from a single day. When record_seen is set to true, the new message count for the conversation is reset to zero.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        gt_message_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        exclude_self: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        bubbled: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        record_seen: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetConversationsIDMessagesSchema),
  postConversationsIDMessages: oc
    .route({
      method: 'POST',
      path: '/conversations/{ID}/messages',
      tags: ['conversations'],
      description:
        "Post a message to a conversation that is with a user who exists within the current access token's bubble. Optionally specify whether emoticons should be parsed into smiley images. Optionally specify whether the message should be bubbled within the app. Additionally, optionally attach a single metadata key/value pair to the message upon submission.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPostConversationsIDMessagesSchema),
  postConversationsIDSchedules: oc
    .route({
      method: 'POST',
      path: '/conversations/{ID}/schedules',
      tags: ['conversations'],
      description:
        "Paginated report of information about messages contributed by conversation and date. Only conversations that exist within the current access token's bubble are considered in the calculations. Optionally roll up all conversations to retrieve one record per date. Optionally specify a date formatted as YYYY-MM-DD to retrieve information just from the single date, along with additional navigational information, which is useful when generating a transcript for a single day and wanting to reference the previous and next days there were messages within the conversation(s).",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointPostConversationsIDSchedulesSchema),
  postConversationsIDSearches: oc
    .route({
      method: 'POST',
      path: '/conversations/{ID}/searches',
      tags: ['conversations'],
      description:
        'Fetch messages authored from within specified conversations that match a query string passed in as a search parameter along with their relevancy score.',
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointPostConversationsIDSearchesSchema),
  getConversationsIDStatuses: oc
    .route({
      method: 'GET',
      path: '/conversations/{ID}/statuses',
      tags: ['conversations'],
      description:
        "Status information about your current relationship with one or more conversations you participating in, provided the conversations exist within the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetConversationsIDStatusesSchema),
  patchConversationsIDStatuses: oc
    .route({
      method: 'PATCH',
      path: '/conversations/{ID}/statuses',
      tags: ['conversations'],
      description:
        'Archive or unarchive a conversation that is with a user who exists within the same bubble.',
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPatchConversationsIDStatusesSchema),
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['groups'],
      description:
        "Fetch an array of all groups that were created by users existing within the current access token's bubble. The groups must be either Public or you must be a member of them. Unlisted and Private groups that you are not a member of are not listed.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetGroupsSchema),
  postGroups: oc
    .route({
      method: 'POST',
      path: '/groups',
      tags: ['groups'],
      description:
        "Create a new group for other members to join. Any user who is using an access token whose bubble you exist in can join your group provided it is not a private group. Private groups can only be joined by members who know its passphrase. Unlisted groups can be joined by anybody as long as they know the Group ID, but they are not referenced anywhere to non-members. Public groups can be joined by anybody, are discoverable, and anyone can see the public groups a user is a member of, provided the group owner exists in their access token's bubble. Groups each have their own discussions, transcripts, schedules, and ability to list and search their members.",
      successDescription: 'Valid Response',
    })
    .output(EndpointPostGroupsSchema),
  postGroupsMessagesMetadataFilters: oc
    .route({
      method: 'POST',
      path: '/groups/messages/metadata/filters',
      tags: ['groups'],
      description:
        'Paginated listing of messages filtered by arbitrary metadata criteria. Messages must match on all key/value pairs passed in. Messages may only match on one value of an array passed in. However, messages are sorted based on how many distinct values they match on (most matches first).',
      successDescription: 'Valid Response',
    })
    .output(EndpointPostGroupsMessagesMetadataFiltersSchema),
  getGroupsMessagesID: oc
    .route({
      method: 'GET',
      path: '/groups/messages/{ID}',
      tags: ['groups'],
      description:
        "Fetch an array of group messages. You can only retrieve messages authored by you or by users existing within the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetGroupsMessagesIDSchema),
  deleteGroupsMessagesID: oc
    .route({
      method: 'DELETE',
      path: '/groups/messages/{ID}',
      tags: ['groups'],
      description:
        'Delete an array of group messages. You must be the owner or moderator of the group.',
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointDeleteGroupsMessagesIDSchema),
  getGroupsMessagesIDMetadata: oc
    .route({
      method: 'GET',
      path: '/groups/messages/{ID}/metadata',
      tags: ['groups'],
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who created the group exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetGroupsMessagesIDMetadataSchema),
  postGroupsMessagesIDMetadata: oc
    .route({
      method: 'POST',
      path: '/groups/messages/{ID}/metadata',
      tags: ['groups'],
      description:
        "Attach one-to-many key/value pairs of metadata to a group message, so long as the user who authored the message exists within the current access token's bubble and you are a member of their group. A key is unique for each author/bubble combination. Attaching metadata with an existing key that was previously created by you, from within the same bubble, overwrites the key with the new value or set of values. The privacy setting allows you to specify who will have access to the metadata: Public metadata by anyone using an access token which grants them access to the user who authored the message and who is also a member of the group the message belongs to; Bubbled metadata by anyone using an access token existing within the current bubble who is also a member of the group the message belongs to; User metadata by you, so long as you are using an access token which grants you access to the user who authored the message and you remain a member of the group; Private metadata by you, so long as you are using an access token existing within the current bubble and you remain a member of the group.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPostGroupsMessagesIDMetadataSchema),
  getGroupsMessagesIDMetadataCollections: oc
    .route({
      method: 'GET',
      path: '/groups/messages/{ID}/metadata/collections',
      tags: ['groups'],
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who created the group exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. Metadata will be grouped by key.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointGetGroupsMessagesIDMetadataCollectionsSchema),
  postGroupsSchedules: oc
    .route({
      method: 'POST',
      path: '/groups/schedules',
      tags: ['groups'],
      description:
        "Paginated report of information about messages contributed by group and date. Only groups you're a member of and group messages authored by users the current access token has access to are considered in the calculations. Optionally roll up all groups to retrieve one record per date. Optionally specify a date formatted as YYYY-MM-DD to retrieve information just from the single date, along with additional navigational information, which is useful when generating a transcript for a single day and wanting to reference the previous and next days there were messages.",
      successDescription: 'Valid Response',
    })
    .output(EndpointPostGroupsSchedulesSchema),
  getGroupsStatuses: oc
    .route({
      method: 'GET',
      path: '/groups/statuses',
      tags: ['groups'],
      description:
        "Retrieve groups that were created by users within the current access token's bubble, along with your current relationship with the groups. The groups must be either Public or you must be a member of them. Unlisted and Private groups that you are not a member of are not listed. Optionally only retrieve groups that you are a member of.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        existing_membership: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetGroupsStatusesSchema),
  getGroupsID: oc
    .route({
      method: 'GET',
      path: '/groups/{ID}',
      tags: ['groups'],
      description:
        "Fetch an array of groups. You can only retrieve groups created by users existing within the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetGroupsIDSchema),
  patchGroupsID: oc
    .route({
      method: 'PATCH',
      path: '/groups/{ID}',
      tags: ['groups'],
      description: 'Modify a group you previously created.',
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPatchGroupsIDSchema),
  getGroupsIDMemberships: oc
    .route({
      method: 'GET',
      path: '/groups/{ID}/memberships',
      tags: ['groups'],
      description:
        "Fetch an array of users who are members of specific groups that you are also a member of. You can only retrieve users existing within the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
        moderators_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(EndpointGetGroupsIDMembershipsSchema),
  postGroupsIDMemberships: oc
    .route({
      method: 'POST',
      path: '/groups/{ID}/memberships',
      tags: ['groups'],
      description:
        "Join a group that was created by a user who exists within the current access token's bubble, or join other users into a group that you created. If you are the group owner, you can pass in a user_id to create membership records for a user you are in a conversation with. The user must exist within the current access token's bubble. If the group is private, you must successfully pass in its passphrase in order to join. You can obtain the passphrase from the group's owner.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPostGroupsIDMembershipsSchema),
  deleteGroupsIDMemberships: oc
    .route({
      method: 'DELETE',
      path: '/groups/{ID}/memberships',
      tags: ['groups'],
      description:
        "Leave a group that you are a member of and that was created by a user who exists within the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointDeleteGroupsIDMembershipsSchema),
  patchGroupsIDMemberships: oc
    .route({
      method: 'PATCH',
      path: '/groups/{ID}/memberships',
      tags: ['groups'],
      description:
        "Promote or demote a member's privileges within a group that you created. The user must exist within the current access token's bubble and be an existing member of the group.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPatchGroupsIDMembershipsSchema),
  getGroupsIDMessages: oc
    .route({
      method: 'GET',
      path: '/groups/{ID}/messages',
      tags: ['groups'],
      description:
        "Retrieve the last {limit} messages in the group, for messages authored by users within the current access token's bubble. If a timeout is 0 or greater, the batch is sorted oldest first. Otherwise, if timeout is a negative number, the transcript is paginated and sorted newest first. Specify a timeout for long polling (which delays the server sending back results for up to n seconds or until results are available, whichever comes first), or default to 0 for immediate results. Optionally record your status as online along with sharing the latest message you've seen with other group members. Optionally specify a gt_message_id to retrieve only messages with an ID greater than that specified (such as greater than the latest message ID received in the last poll). Optionally only poll for messages authored by other members of the group, and echo messages authored by you when sending, for a perceived increase in performance. Optionally only retrieve messages that were posted from within the current access token's bubble. Optionally specify a date formatted as YYYY-MM-DD to retrieve a transcript of messages from a single day. When record_seen is set to true, the new message count for the group is reset to zero.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        gt_message_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        exclude_self: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        include_deleted: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        bubbled: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        record_seen: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetGroupsIDMessagesSchema),
  postGroupsIDMessages: oc
    .route({
      method: 'POST',
      path: '/groups/{ID}/messages',
      tags: ['groups'],
      description:
        "Post a message to a group that you are a member of and that was created by a user who exists within the current access token's bubble. Optionally specify whether emoticons should be parsed into smiley images. Additionally, optionally attach a single metadata key/value pair to the group message upon submission.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPostGroupsIDMessagesSchema),
  postGroupsIDSchedules: oc
    .route({
      method: 'POST',
      path: '/groups/{ID}/schedules',
      tags: ['groups'],
      description:
        "Paginated report of information about group messages contributed by conversation and date. Only groups you're a member of and group messages authored by users existing within the current access token's bubble are considered in the calculations. Optionally roll up all groups to retrieve one record per date. Optionally specify a date formatted as YYYY-MM-DD to retrieve information just from the single date, along with additional navigational information, which is useful when generating a transcript for a single day and wanting to reference the previous and next days there were messages within the group discussion(s).",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointPostGroupsIDSchedulesSchema),
  getGroupsIDStatuses: oc
    .route({
      method: 'GET',
      path: '/groups/{ID}/statuses',
      tags: ['groups'],
      description:
        "Status information about your current relationship with one or more groups you are a member of, provided the users who created the groups exist within the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetGroupsIDStatusesSchema),
  getIndustries: oc
    .route({
      method: 'GET',
      path: '/industries',
      tags: ['industries'],
      successDescription: 'Valid Response',
    })
    .output(EndpointGetIndustriesSchema),
  postMarkdown: oc
    .route({
      method: 'POST',
      path: '/markdown',
      tags: ['markdown'],
      successDescription: 'Valid Response',
    })
    .output(EndpointPostMarkdownSchema),
  getMarkdownEmoticons: oc
    .route({
      method: 'GET',
      path: '/markdown/emoticons',
      tags: ['markdown'],
      successDescription: 'Valid Response',
    })
    .output(EndpointGetMarkdownEmoticonsSchema),
  postMessagesMetadataFilters: oc
    .route({
      method: 'POST',
      path: '/messages/metadata/filters',
      tags: ['messages'],
      description:
        'Paginated listing of messages filtered by arbitrary metadata criteria. Messages must match on all key/value pairs passed in. Messages may only match on one value of an array passed in. However, messages are sorted based on how many distinct values they match on (most matches first).',
      successDescription: 'Valid Response',
    })
    .output(EndpointPostMessagesMetadataFiltersSchema),
  getMessagesID: oc
    .route({
      method: 'GET',
      path: '/messages/{ID}',
      tags: ['messages'],
      description:
        "Fetch an array of messages. You can only retrieve messages authored by you or by users who exist within the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetMessagesIDSchema),
  getMessagesIDMetadata: oc
    .route({
      method: 'GET',
      path: '/messages/{ID}/metadata',
      tags: ['messages'],
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who authored the message exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetMessagesIDMetadataSchema),
  postMessagesIDMetadata: oc
    .route({
      method: 'POST',
      path: '/messages/{ID}/metadata',
      tags: ['messages'],
      description:
        "Attach one-to-many key/value pairs of metadata to a message, so long as the user who authored the message exists within the current access token's bubble. A key is unique for each author/bubble combination. Attaching metadata with an existing key that was previously created by you, from within the same bubble, overwrites the key with the new value or set of values. The privacy setting allows you to specify who will have access to the metadata: Public metadata by you or the other user in the message's conversation, using an access token which grants you access to the user who authored the message, if it wasn't you; Bubbled metadata by you or the other user in the message's conversation, using an access token existing within the current bubble; User metadata by you, so long as you are using an access token which grants you access to the user who authored the message, if it wasn't you; Private metadata by you, so long as you are using an access token existing within the current bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPostMessagesIDMetadataSchema),
  getMessagesIDMetadataCollections: oc
    .route({
      method: 'GET',
      path: '/messages/{ID}/metadata/collections',
      tags: ['messages'],
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who authored the message exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. Metadata will be grouped by key.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointGetMessagesIDMetadataCollectionsSchema),
  postPositions: oc
    .route({
      method: 'POST',
      path: '/positions',
      tags: ['positions'],
      description: "Update the OAuth'ed end user's Curriculum Vitae by adding a position.",
      successDescription: 'Valid Response',
    })
    .output(EndpointPostPositionsSchema),
  deletePositionsID: oc
    .route({
      method: 'DELETE',
      path: '/positions/{ID}',
      tags: ['positions'],
      description: "Remove an item from the OAuth'ed end user's Curriculum Vitae.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointDeletePositionsIDSchema),
  patchPositionsID: oc
    .route({
      method: 'PATCH',
      path: '/positions/{ID}',
      tags: ['positions'],
      description:
        "Update the OAuth'ed end user's Curriculum Vitae by modifying an existing position.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPatchPositionsIDSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['users'],
      description:
        "Fetch an array of users that you've been matched with, connected with, skipped, or muted. You can only retrieve users existing within the current access token's bubble. This report may be limited to the last ~500-1000 users you've communicated with within the access token's bubble. Matches are always ordered by synergy, and the order_by parameter is ignored. You can only retrieve bubbled users when retrieving matches, and the bubbled parameter is ignored otherwise. Your 100 best algorithmic matches are based on: Complementary data submitted to Profiles, CVs, and Metadata; Complementary data acquired from third-parties; Location information; Many behavioral data points, such as how responsive users are to connections; Degrees of separation (mutual connections); etc. You may connect with 3 of these algorithmic matches per day for free. However, new members are allowed a grace period of additional daily matches. Each time you choose to meet or mute one of your algorithmic matches, a new match is introduced.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        filter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(v.picklist(['connections', 'matches', 'skipped', 'muted']), 'connections'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.picklist(['id', 'last_activity', 'first_name', 'last_name', 'industry']),
              'id',
            ),
          ),
        ),
        bubbled: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetUsersSchema),
  postUsersInvites: oc
    .route({
      method: 'POST',
      path: '/users/invites',
      tags: ['users'],
      description:
        "Invite users to into your current access token's bubble by having Dazah send out email invitations on your behalf. The invitation sends users to begin the OAuth flow for the current application (based on the settings specified in the application's profile), and therefore they will be redirected to the application upon signing up / logging in. Upon doing so, if they aren't already, they will automatically be connected with you as well. If your current access token does not escape the bubble, the invitation will specify you wish to connect within the application's name. If your current access token escapes the bubble, the invitation will specify you wish to connect within Dazah. Submit either a list of emails, or a LinkedIn or Outlook CSV file. You can retrieve your LinkedIn CSV file by exporting your LinkedIn Connections at https://www.linkedin.com/people/export-settings. You can retrieve your Outlook CSV file by using the Outlook Import and Export Wizard. This endpoint buckets the invitations into four categories: Existing invites are existing users who are already connected with you within the current bubble, and are therefore not emailed; Discovered invites are existing Dazah users who are available to be connected with within the current bubble, and are therefore not emailed. Now that they have been discovered, the users/{:ID}/meet API endpoint may be used to connect with them; Invalid invites are existing Dazah users who are unavailable to be connected with, because they have deactivated accounts, are muting you, etc., and are therefore not emailed; Emailed invites are queued to receive an invitation within approximately 1 hour. Note that if you are attempting to invite an existing Dazah user who does not currently exist within your current access token's bubble, they will fall within the Discovered bucket if your current access token escapes the bubble, but will be emailed an invitation to join the application if your current access token does not escape the bubble.",
      successDescription: 'Valid Response',
    })
    .output(EndpointPostUsersInvitesSchema),
  postUsersMetadataFilters: oc
    .route({
      method: 'POST',
      path: '/users/metadata/filters',
      tags: ['users'],
      description:
        'Paginated listing of users filtered by arbitrary metadata criteria. Users must match on all key/value pairs passed in. Users may only match on one value of an array passed in. However, users are sorted based on how many distinct values they match on (most matches first).',
      successDescription: 'Valid Response',
    })
    .output(EndpointPostUsersMetadataFiltersSchema),
  getUsersNearby: oc
    .route({
      method: 'GET',
      path: '/users/nearby',
      tags: ['users'],
      description:
        "Fetch an array of users that are geographically close to a set of coordinates. You can only retrieve users existing within the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        latitude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        longitude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetUsersNearbySchema),
  postUsersSearches: oc
    .route({
      method: 'POST',
      path: '/users/searches',
      tags: ['users'],
      description:
        "Filter and perform a weighted search against user profile fields, CV fields, and metadata by specifying a string to search on for each individual field. By default, results are filtered such that all words in the string must exist, unless you seprate the words with OR. To perform a weighted search (as opposed to filtering), specify the weight (from 0-100) the search algorithm should assign to the field. You can optionally exclude users who you are already in or not in conversations with, exclude users who you previously skipped, or exclude users who you are muting. By doing so, you can effectively customize your own matching algorithm. You can specify geo coordinates to only find users a certain distance away from a specific location, or only find users within a certain distance from the OAuth'ed end-user's last known location. If your app utilizes multiple audience segments, you can specify which audiences you would like to search. You can also limit users to just those who have been recently active. You can also choose to only receive users originating from the current access token's bubble. Only users existing within the current access token's bubble will be matched, and you can only search within a group created by a bubbled user.",
      successDescription: 'Valid Response',
    })
    .output(EndpointPostUsersSearchesSchema),
  getUsersID: oc
    .route({
      method: 'GET',
      path: '/users/{ID}',
      tags: ['users'],
      description:
        "Fetch an array of users. You can only retrieve users existing within the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetUsersIDSchema),
  getUsersIDGroups: oc
    .route({
      method: 'GET',
      path: '/users/{ID}/groups',
      tags: ['users'],
      description:
        "You can only retrieve groups that were created by users existing within the current access token's bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointGetUsersIDGroupsSchema),
  getUsersIDGroupsMessages: oc
    .route({
      method: 'GET',
      path: '/users/{ID}/groups/messages',
      tags: ['users'],
      description:
        "Paginated transcript of group messages authored by an individual user who exists within the current access token's bubble. Messages are sorted oldest to newest.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetUsersIDGroupsMessagesSchema),
  postUsersIDMessages: oc
    .route({
      method: 'POST',
      path: '/users/{ID}/messages',
      tags: ['users'],
      description:
        "Initiate a conversation with a user who exists within the current access token's bubble by sending them an introductory message. If you aren't already in a conversation with them, this endpoint meets them first, and then sends the message. Note that if you aren't in an existing conversation, you still must meet the criteria to meet them, meaning the user must currently be free for you to meet. You will receive an error message unless it is currently free for you to meet the user. You can use the users/{:IDS}/synergies endpoint to first determine if the user isn't already in a conversation with you and is free for you to meet and, if they aren't, how to pay to meet them. If you don't specify a message, it defaults to your custom introductory message defined in your settings.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPostUsersIDMessagesSchema),
  getUsersIDMetadata: oc
    .route({
      method: 'GET',
      path: '/users/{ID}/metadata',
      tags: ['users'],
      description:
        "Retrieve all key/value pairs attached to the current user that you have access to, so long as the user exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. You will receive an error message unless either the current access token is bubbled, the user is an algorithmic match for you and you have not reached your quota of new introductions for the day, or you have paid to meet them. However, you can always use the /users/metadata/filters endpoint to filter across all users, including those that are unmatched, existing within the current access token's bubble based on preknown metadata key/value pairs.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(EndpointGetUsersIDMetadataSchema),
  postUsersIDMetadata: oc
    .route({
      method: 'POST',
      path: '/users/{ID}/metadata',
      tags: ['users'],
      description:
        "Attach one-to-many key/value pairs of metadata to a user, so long as the user exists within the current access token's bubble. You can set one key at a time, with one or many values. A key is unique for each author/bubble combination. Attaching metadata with an existing key that was previously created by you, from within the same bubble, overwrites the key with the new value or set of values. The privacy setting allows you to specify who will have access to the metadata: Public metadata by anyone using an access token which grants them access to the user; Bubbled metadata by anyone using an access token existing within the current bubble; User metadata by you, so long as you are using an access token which grants you access to the user; Private metadata by you, so long as you are using an access token existing within the current bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPostUsersIDMetadataSchema),
  getUsersIDMetadataCollections: oc
    .route({
      method: 'GET',
      path: '/users/{ID}/metadata/collections',
      tags: ['users'],
      description:
        "Retrieve all key/value pairs attached to the current user that you have access to, so long as the user exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. You will receive an error message unless either the current access token is bubbled, the user is an algorithmic match for you and you have not reached your quota of new introductions for the day, or you have paid to meet them. However, you can always use the /users/metadata/filters endpoint to filter across all users, including those that are unmatched, existing within the current access token's bubble based on preknown metadata key/value pairs. Metadata will be grouped by key.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointGetUsersIDMetadataCollectionsSchema),
  getUsersIDPositions: oc
    .route({
      method: 'GET',
      path: '/users/{ID}/positions',
      tags: ['users'],
      description:
        "Retrieve the CV of a user who exists within the current access token's bubble. You will receive an error message unless either the current access token is bubbled, the user is an algorithmic match for you and you have not reached your quota of new introductions for the day, or you have paid to meet them. You can only record CV data to your own account. However, any app that you have OAuth'ed against can do so. By default, you will receive CV data that all apps have recorded for the user. Optionally, you can choose to only receive data that the current access token's bubble has recorded.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        bubbled: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
      }),
    )
    .output(EndpointGetUsersIDPositionsSchema),
  getUsersIDSynergies: oc
    .route({
      method: 'GET',
      path: '/users/{ID}/synergies',
      tags: ['users'],
      description:
        "Determine your match relationship with one or more users who exist within the current access token's bubble. Under some conditions, the price to meet the user will be $0. However, if this is not the case, the PayPal URL payment method will be provided along with the price to meet the user. The PayPal API can be leveraged to send payments programatically, provided the parameters passed in remain the same to ensure that the payment is correctly recorded. Once the payment has been recorded via PayPal IPN, the price to meet the user changes to $0. You can then call the users/{:ID}/meet endpoint to meet the user.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetUsersIDSynergiesSchema),
  patchUsersIDSynergies: oc
    .route({
      method: 'PATCH',
      path: '/users/{ID}/synergies',
      tags: ['users'],
      description:
        "Skip, mute or unmute a user you've been matched with. Skipped matches are only presented as algorithmic matches after all other candidates have been exhausted. You cannot be matched with or meet muted users. You can only skip, mute or unmute users existing within the same bubble.",
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPatchUsersIDSynergiesSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users/~',
      tags: ['users'],
      description:
        "Retrieve the currently OAuth'ed end-user, based on the access token being used, including private information and settings such as their email address.",
      successDescription: 'Valid Response',
    })
    .output(EndpointGetUsers2Schema),
  patchUsers: oc
    .route({
      method: 'PATCH',
      path: '/users/~',
      tags: ['users'],
      description:
        "Update the OAuth'ed end user's account profile. At this time, for anti-spam reasons, restrictions preclude the ability to update email address and some other settings via the API.",
      successDescription: 'Valid Response',
    })
    .output(EndpointPatchUsersSchema),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['webhooks'],
      description: 'Fetch a listing of all webhooks owned by the current user/bubble combination.',
      successDescription: 'Valid Response',
    })
    .output(EndpointGetWebhooksSchema),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['webhooks'],
      description:
        "Register a new webhook for the current user/bubble combination. Specify an object_id to only be notified on an event related to that specific Conversation ID, Group ID, or User ID. Your access token must have access to the user being tracked, user you are in the conversation with, or user who created the group. You must be connected with a user in order to keep track of their online status. Alternatively, do not specify an object_id to be notified on all events that are related to conversations you're in, groups you're a member of, or users you are in conversations with. You may only have one webhook for each object_id/event. The webhook URI must reside on your own server. Webhooks do not expire when the access token used to create them expires. However, they will temporarily cease to function if the user who created them deauthorizes access to the application (effectively no longer existing within the bubble), unless/until the user reauthorizes the application using OAuth.",
      successDescription: 'Valid Response',
    })
    .output(EndpointPostWebhooksSchema),
  deleteWebhooksID: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{ID}',
      tags: ['webhooks'],
      description:
        'Delete a webhook that was previously registered by the current user/bubble combination.',
      successDescription: 'Valid Response',
    })
    .input(
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointDeleteWebhooksIDSchema),
}
