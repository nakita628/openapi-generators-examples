import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const usersConversationsRouter = t.router({
  getUsersConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(Schema.String),
          exclude_archived: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channels: Schema.Array(ObjsConversationSchema).check(Schema.isUnique()),
          ok: DefsOkTrueSchema,
          response_metadata: Schema.optionalKey(
            Schema.StructWithRest(Schema.Struct({ next_cursor: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['next_cursor'].includes(key)),
              ),
            ),
          ),
        }).annotate({
          description:
            'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
