import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        status_update_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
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
      }),
    )
    .output(v.partial(v.object({ data: StatusUpdateResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusUpdatesStatusUpdateGid: t.procedure
    .input(v.object({ status_update_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusUpdates: t.procedure
    .input(
      v.object({
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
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
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(StatusUpdateCompactSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusUpdates: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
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
          data: StatusUpdateRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: StatusUpdateResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
