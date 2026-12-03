import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsBotIdSchema, DefsOkTrueSchema, DefsTeamSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const authTestRouter = t.router({
  getAuthTest: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            bot_id: Schema.optionalKey(DefsBotIdSchema),
            is_enterprise_install: Schema.optionalKey(Schema.Boolean),
            ok: DefsOkTrueSchema,
            team: Schema.String,
            team_id: DefsTeamSchema,
            url: Schema.String,
            user: Schema.String,
            user_id: DefsUserIdSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'bot_id',
                  'is_enterprise_install',
                  'ok',
                  'team',
                  'team_id',
                  'url',
                  'user',
                  'user_id',
                ].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Schema for successful response auth.test method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
