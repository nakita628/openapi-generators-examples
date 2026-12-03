import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'comment-id': type('string') }))
  .output(type({ comment: CommentSchema.describe('Resource object representing comment\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommentsCommentId = os
  .route({
    method: 'GET',
    path: '/comments/{comment-id}',
    tags: ['comments'],
    summary: 'Retrieve a comment',
    description: 'Retrieve a comment for an entity identified by comment ID.\n',
  })
  .input(type({ 'comment-id': type('string') }))
  .output(type({ comment: CommentSchema.describe('Resource object representing comment\n') }))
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
      'entity_type?': type(
        "'customer' | 'subscription' | 'invoice' | 'quote' | 'credit_note' | 'transaction' | 'plan' | 'addon' | 'coupon' | 'order' | 'business_entity' | 'item_family' | 'item' | 'item_price' | 'price_variant' | 'task'",
      ),
      'entity_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'created_at?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
      ),
      'sort_by?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ 'asc?': "'created_at'", 'desc?': "'created_at'", '+': 'delete' }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({ comment: CommentSchema.describe('Resource object representing comment') }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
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
  .output(type({ comment: CommentSchema.describe('Resource object representing comment\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
