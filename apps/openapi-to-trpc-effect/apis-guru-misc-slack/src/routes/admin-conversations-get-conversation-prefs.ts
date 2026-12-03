import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsGetConversationPrefsRouter = t.router({
  getAdminConversationsGetConversationPrefs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            ok: DefsOkTrueSchema,
            prefs: Schema.optionalKey(
              Schema.Struct({
                can_thread: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.Array(Schema.String)),
                    user: Schema.optionalKey(Schema.Array(Schema.String)),
                  }),
                ),
                who_can_post: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.Array(Schema.String)),
                    user: Schema.optionalKey(Schema.Array(Schema.String)),
                  }),
                ),
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['ok', 'prefs'].includes(key)),
            ),
          )
          .annotate({
            description:
              'Schema for successful response of admin.conversations.getConversationPrefs',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
