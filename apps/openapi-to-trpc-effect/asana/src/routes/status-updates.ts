import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_update_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(StatusUpdateResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusUpdatesStatusUpdateGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_update_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusUpdates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          created_since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(StatusUpdateCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusUpdates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(StatusUpdateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(StatusUpdateResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
