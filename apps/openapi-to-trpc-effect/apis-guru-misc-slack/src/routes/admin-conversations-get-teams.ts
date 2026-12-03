import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, DefsTeamSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsGetTeamsRouter = t.router({
  getAdminConversationsGetTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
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
            team_ids: Schema.Array(DefsTeamSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['ok', 'response_metadata', 'team_ids'].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'Schema for successful response of admin.conversations.getTeams',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
