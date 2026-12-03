import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  NextPageSchema,
  StatusUpdateCompactSchema,
  StatusUpdateRequestSchema,
  StatusUpdateResponseSchema,
} from '../components'

export const getStatusUpdatesStatusUpdateGid = os
  .route({
    method: 'GET',
    path: '/status_updates/{status_update_gid}',
    tags: ['Status updates'],
    summary: 'Get a status update',
    description: 'Returns the complete record for a single status update.',
    successDescription: "Successfully retrieved the specified object's status updates.",
  })
  .input(
    v.object({
      status_update_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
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
              'author',
              'author.name',
              'created_at',
              'created_by',
              'created_by.name',
              'hearted',
              'hearts',
              'hearts.user',
              'hearts.user.name',
              'html_text',
              'liked',
              'likes',
              'likes.user',
              'likes.user.name',
              'modified_at',
              'num_hearts',
              'num_likes',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'reaction_summary',
              'reaction_summary.count',
              'reaction_summary.emoji_base',
              'reaction_summary.reacted',
              'reaction_summary.variant',
              'resource_subtype',
              'status_type',
              'text',
              'title',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: StatusUpdateResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStatusUpdatesStatusUpdateGid = os
  .route({
    method: 'DELETE',
    path: '/status_updates/{status_update_gid}',
    tags: ['Status updates'],
    summary: 'Delete a status update',
    description: 'Deletes a specific, existing status update.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified status.',
  })
  .input(
    v.object({
      status_update_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusUpdates = os
  .route({
    method: 'GET',
    path: '/status_updates',
    tags: ['Status updates'],
    summary: 'Get status updates from an object',
    description: 'Returns the compact status update records for all updates on the object.',
    successDescription: "Successfully retrieved the specified object's status updates.",
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      parent: v.string(),
      created_since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      opt_fields: v.optional(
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
              'author',
              'author.name',
              'created_at',
              'created_by',
              'created_by.name',
              'hearted',
              'hearts',
              'hearts.user',
              'hearts.user.name',
              'html_text',
              'liked',
              'likes',
              'likes.user',
              'likes.user.name',
              'modified_at',
              'num_hearts',
              'num_likes',
              'offset',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'path',
              'reaction_summary',
              'reaction_summary.count',
              'reaction_summary.emoji_base',
              'reaction_summary.reacted',
              'reaction_summary.variant',
              'resource_subtype',
              'status_type',
              'text',
              'title',
              'uri',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(StatusUpdateCompactSchema), next_page: NextPageSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatusUpdates = os
  .route({
    method: 'POST',
    path: '/status_updates',
    tags: ['Status updates'],
    summary: 'Create a status update',
    description:
      'Creates a new status update on an object.\nReturns the full record of the newly created status update.',
    successStatus: 201,
    successDescription: 'Successfully created a new status update.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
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
              'author',
              'author.name',
              'created_at',
              'created_by',
              'created_by.name',
              'hearted',
              'hearts',
              'hearts.user',
              'hearts.user.name',
              'html_text',
              'liked',
              'likes',
              'likes.user',
              'likes.user.name',
              'modified_at',
              'num_hearts',
              'num_likes',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'reaction_summary',
              'reaction_summary.count',
              'reaction_summary.emoji_base',
              'reaction_summary.reacted',
              'reaction_summary.variant',
              'resource_subtype',
              'status_type',
              'text',
              'title',
            ]),
          ),
        ),
      ),
      data: v.optional(StatusUpdateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: StatusUpdateResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
