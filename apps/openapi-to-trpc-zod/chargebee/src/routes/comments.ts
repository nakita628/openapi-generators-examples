import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommentSchema } from '../components'

const t = initTRPC.create()

export const commentsRouter = t.router({
  postCommentsCommentIdDelete: t.procedure
    .input(z.object({ 'comment-id': z.string() }))
    .output(
      z
        .object({
          comment: CommentSchema.meta({ description: 'Resource object representing comment\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsCommentId: t.procedure
    .input(z.object({ 'comment-id': z.string() }))
    .output(
      z
        .object({
          comment: CommentSchema.meta({ description: 'Resource object representing comment\n' }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComments: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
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
          .meta({ examples: ['1456332678'], deprecated: false })
          .exactOptional(),
        sort_by: z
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
          .meta({ examples: [null] })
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postComments: t.procedure
    .output(
      z
        .object({
          comment: CommentSchema.meta({ description: 'Resource object representing comment\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
