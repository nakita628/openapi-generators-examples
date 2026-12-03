import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const notificationsJsonRouter = t.router({
  getNotificationsJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          load_more_notifications: Schema.optionalKey(Schema.String),
          notifications: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                created_at: Schema.optionalKey(Schema.String),
                data: Schema.optionalKey(
                  Schema.Struct({
                    badge_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    badge_name: Schema.optionalKey(Schema.String),
                    badge_slug: Schema.optionalKey(Schema.String),
                    badge_title: Schema.optionalKey(Schema.Boolean),
                    username: Schema.optionalKey(Schema.String),
                  }),
                ),
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                notification_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                post_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
                read: Schema.optionalKey(Schema.Boolean),
                slug: Schema.optionalKey(Schema.NullOr(Schema.String)),
                topic_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
                user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          seen_notification_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total_rows_notifications: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
