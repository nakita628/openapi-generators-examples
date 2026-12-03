import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, DefsUserIdSchema, ObjsPagingSchema } from '../components'

const t = initTRPC.create()

export const teamAccessLogsRouter = t.router({
  getTeamAccessLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          before: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            logins: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  count: Schema.Number.check(Schema.isInt()),
                  country: Schema.NullOr(Schema.String),
                  date_first: Schema.Number.check(Schema.isInt()),
                  date_last: Schema.Number.check(Schema.isInt()),
                  ip: Schema.NullOr(Schema.String),
                  isp: Schema.NullOr(Schema.String),
                  region: Schema.NullOr(Schema.String),
                  user_agent: Schema.String,
                  user_id: DefsUserIdSchema,
                  username: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'count',
                      'country',
                      'date_first',
                      'date_last',
                      'ip',
                      'isp',
                      'region',
                      'user_agent',
                      'user_id',
                      'username',
                    ].includes(key),
                  ),
                ),
              ),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
            ok: DefsOkTrueSchema,
            paging: ObjsPagingSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['logins', 'ok', 'paging'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response from team.accessLogs method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
