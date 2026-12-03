import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ 'comment-id': z.string() }))
  .output(
    z
      .object({
        comment: CommentSchema.meta({ description: 'Resource object representing comment\n' }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'comment-id': z.string() }))
  .output(
    z
      .object({
        comment: CommentSchema.meta({ description: 'Resource object representing comment\n' }),
      })
      .meta({ examples: [null] }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      entity_type: z
        .enum([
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
        ])
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
      entity_id: z
        .string()
        .max(100)
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
      created_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              after: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              before: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              on: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[\d{10},\d{10}\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1456332678'], deprecated: false }),
        )
        .exactOptional(),
      sort_by: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .looseObject({
              asc: z
                .literal('created_at')
                .meta({ examples: [null] })
                .exactOptional(),
              desc: z
                .literal('created_at')
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: [null] }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                comment: CommentSchema.meta({
                  description: 'Resource object representing comment',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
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
    z
      .object({
        comment: CommentSchema.meta({ description: 'Resource object representing comment\n' }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
