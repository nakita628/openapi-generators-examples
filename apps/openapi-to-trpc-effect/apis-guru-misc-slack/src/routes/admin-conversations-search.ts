import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ObjsChannelSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsSearchRouter = t.router({
  getAdminConversationsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_ids: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          search_channel_types: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          sort_dir: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ channels: Schema.Array(ObjsChannelSchema), next_cursor: Schema.String }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['channels', 'next_cursor'].includes(key)),
            ),
          )
          .annotate({
            description: 'Schema for successful response of admin.conversations.search',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
