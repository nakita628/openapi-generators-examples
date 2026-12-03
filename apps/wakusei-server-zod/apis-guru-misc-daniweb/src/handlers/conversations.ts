import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EndpointGetConversationsIDMessagesSchema,
  EndpointGetConversationsIDSchema,
  EndpointGetConversationsIDStatusesSchema,
  EndpointGetConversationsStatusesSchema,
  EndpointPatchConversationsIDStatusesSchema,
  EndpointPostConversationsIDMessagesSchema,
  EndpointPostConversationsIDSchedulesSchema,
  EndpointPostConversationsIDSearchesSchema,
  EndpointPostConversationsSchedulesSchema,
  EndpointPostConversationsSearchesSchema,
} from '../components'

export const postConversationsSchedules = os
  .route({
    method: 'POST',
    path: '/conversations/schedules',
    tags: ['conversations'],
    description:
      "Paginated report of information about messages contributed by conversation and date. Only conversations that exist within the current access token's bubble are considered in the calculations. Optionally roll up all conversations to retrieve one record per date. Optionally specify a date formatted as YYYY-MM-DD to retrieve information just from the single date, along with additional navigational information, which is useful when generating a transcript for a single day and wanting to reference the previous and next days there were messages.",
    successDescription: 'Valid Response',
  })
  .output(EndpointPostConversationsSchedulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsSearches = os
  .route({
    method: 'POST',
    path: '/conversations/searches',
    tags: ['conversations'],
    description:
      'Fetch messages authored from within the current bubble that match a query string passed in as a search parameter along with their relevancy score.',
    successDescription: 'Valid Response',
  })
  .output(EndpointPostConversationsSearchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsStatuses = os
  .route({
    method: 'GET',
    path: '/conversations/statuses',
    tags: ['conversations'],
    description:
      "Retrieve conversations that you are participating in with users who exists within the same bubble, along with your current relationship with the conversations. The user_a / user_b properties of the conversation are populated with as much data as is available if the user is not you. If the user is you, only the id field is populated. There is a separate status endpoint to retrieve relationship information for individual conversations. Optionally filter: 'new' to only show conversations with messages you haven't yet seen; 'introductions' to only show conversations where users have introduced themselves to you but nothing more; 'unreplied' to only show conversations where you have introduced yourself to other users but nothing more; 'notifications' to show all conversations where the other user was the last person to message. Optionally only show conversations engaging within the existing access token's bubble. This report is limited to your ~500-1000 most recently active conversations you've engaged in within current the access token's bubble.",
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      filter: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.enum(['new', 'introductions', 'unreplied', 'notifications']),
        )
        .exactOptional(),
      include_archived: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      bubbled: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(50),
        )
        .exactOptional(),
    }),
  )
  .output(EndpointGetConversationsStatusesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsID = os
  .route({
    method: 'GET',
    path: '/conversations/{ID}',
    tags: ['conversations'],
    description:
      "Fetch an array of conversations. You can only retrieve conversations with users who exist within the current access token's bubble.",
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      ID: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1),
              ),
            )
            .max(100),
        ),
      ),
    }),
  )
  .output(EndpointGetConversationsIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsIDMessages = os
  .route({
    method: 'GET',
    path: '/conversations/{ID}/messages',
    tags: ['conversations'],
    description:
      "Retrieve the last {limit} messages in the conversation, provided the conversations exist within the current access token's bubble. If a timeout is 0 or greater, the batch is sorted oldest first. Otherwise, if timeout is a negative number, the transcript is paginated and sorted newest first. Specify a timeout for long polling (which delays the server sending back results for up to n seconds or until results are available, whichever comes first), or default to 0 for immediate results. Optionally record your status as online along with sharing the latest message you've seen with the other conversation participant. Optionally specify a gt_message_id to retrieve only messages with an ID greater than that specified (such as greater than the latest message ID received in the last poll). Optionally only poll for messages authored by the other person in the conversation, and echo messages authored by you when sending, for a perceived increase in performance. Optionally only retrieve messages that were posted from within the current access token's bubble. Optionally specify a date formatted as YYYY-MM-DD to retrieve a transcript of messages from a single day. When record_seen is set to true, the new message count for the conversation is reset to zero.",
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      ),
      gt_message_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        )
        .exactOptional(),
      exclude_self: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      date: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      bubbled: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      record_seen: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      timeout: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(0),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(50),
        )
        .exactOptional(),
    }),
  )
  .output(EndpointGetConversationsIDMessagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsIDMessages = os
  .route({
    method: 'POST',
    path: '/conversations/{ID}/messages',
    tags: ['conversations'],
    description:
      "Post a message to a conversation that is with a user who exists within the current access token's bubble. Optionally specify whether emoticons should be parsed into smiley images. Optionally specify whether the message should be bubbled within the app. Additionally, optionally attach a single metadata key/value pair to the message upon submission.",
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      ),
    }),
  )
  .output(EndpointPostConversationsIDMessagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsIDSchedules = os
  .route({
    method: 'POST',
    path: '/conversations/{ID}/schedules',
    tags: ['conversations'],
    description:
      "Paginated report of information about messages contributed by conversation and date. Only conversations that exist within the current access token's bubble are considered in the calculations. Optionally roll up all conversations to retrieve one record per date. Optionally specify a date formatted as YYYY-MM-DD to retrieve information just from the single date, along with additional navigational information, which is useful when generating a transcript for a single day and wanting to reference the previous and next days there were messages within the conversation(s).",
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      ID: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1),
              ),
            )
            .max(100),
        ),
      ),
    }),
  )
  .output(EndpointPostConversationsIDSchedulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsIDSearches = os
  .route({
    method: 'POST',
    path: '/conversations/{ID}/searches',
    tags: ['conversations'],
    description:
      'Fetch messages authored from within specified conversations that match a query string passed in as a search parameter along with their relevancy score.',
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      ID: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1),
              ),
            )
            .max(100),
        ),
      ),
    }),
  )
  .output(EndpointPostConversationsIDSearchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsIDStatuses = os
  .route({
    method: 'GET',
    path: '/conversations/{ID}/statuses',
    tags: ['conversations'],
    description:
      "Status information about your current relationship with one or more conversations you participating in, provided the conversations exist within the current access token's bubble.",
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      ID: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1),
              ),
            )
            .max(100),
        ),
      ),
    }),
  )
  .output(EndpointGetConversationsIDStatusesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConversationsIDStatuses = os
  .route({
    method: 'PATCH',
    path: '/conversations/{ID}/statuses',
    tags: ['conversations'],
    description:
      'Archive or unarchive a conversation that is with a user who exists within the same bubble.',
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      ),
    }),
  )
  .output(EndpointPatchConversationsIDStatusesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
