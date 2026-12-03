import { os } from '@orpc/server'
import * as v from 'valibot'
import { CommentSchema } from '../components'

export const postCommentsCommentIdDelete = os
  .route({
    method: 'POST',
    path: '/comments/{comment-id}/delete',
    tags: ['comments'],
    summary: 'Delete a comment',
    description:
      'Delete a comment for an [entity](/docs/api/v2/pcv-1/comments/create-a-comment#entity_type) identified by comment ID.\n\nOnly the comments that are added via Admin console and API can be deleted. Chargebee generated "System" comments cannot be deleted.\n',
  })
  .input(v.object({ 'comment-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        comment: v.pipe(CommentSchema, v.description('Resource object representing comment\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommentsCommentId = os
  .route({
    method: 'GET',
    path: '/comments/{comment-id}',
    tags: ['comments'],
    summary: 'Retrieve a comment',
    description: 'Retrieve a comment for an entity identified by comment ID.\n',
  })
  .input(v.object({ 'comment-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        comment: v.pipe(CommentSchema, v.description('Resource object representing comment\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComments = os
  .route({
    method: 'GET',
    path: '/comments',
    tags: ['comments'],
    summary: 'List comments',
    description:
      'Retrieve the list of comments sorted by the recent ones on the top.\n\nIf you want to retrieve the list of comments for an [entity](/docs/api/v2/pcv-1/comments/list-comments), for example, subscription you can filter them by passing the entity type and unique identifier for that entity, for example, subscription ID.\n',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      entity_type: v.optional(
        v.pipe(
          v.picklist([
            'customer',
            'subscription',
            'invoice',
            'quote',
            'credit_note',
            'transaction',
            'plan',
            'addon',
            'coupon',
            'order',
            'business_entity',
            'item_family',
            'item',
            'item_price',
            'price_variant',
            'task',
          ]),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      entity_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1456332678'], deprecated: false }),
        ),
      ),
      sort_by: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.looseObject({
              asc: v.pipe(v.literal('created_at'), v.metadata({ examples: [null] })),
              desc: v.pipe(v.literal('created_at'), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                comment: v.pipe(
                  CommentSchema,
                  v.description('Resource object representing comment'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComments = os
  .route({
    method: 'POST',
    path: '/comments',
    tags: ['comments'],
    summary: 'Create a comment',
    description:
      'Create a new comment for an entity. The newly added comment will be shown in the web interface as well.\n',
  })
  .output(
    v.pipe(
      v.object({
        comment: v.pipe(CommentSchema, v.description('Resource object representing comment\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
