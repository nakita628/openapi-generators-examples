import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  NextPageSchema,
  StatusUpdateCompactSchema,
  StatusUpdateRequestSchema,
  StatusUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const statusUpdatesRouter = t.router({
  getStatusUpdatesStatusUpdateGid: t.procedure
    .input(
      z.object({
        status_update_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: StatusUpdateResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusUpdatesStatusUpdateGid: t.procedure
    .input(z.object({ status_update_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusUpdates: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        parent: z.string(),
        created_since: z.iso.datetime({ offset: true }).exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(StatusUpdateCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusUpdates: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: StatusUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: StatusUpdateResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
