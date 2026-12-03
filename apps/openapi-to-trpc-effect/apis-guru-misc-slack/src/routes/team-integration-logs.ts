import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DefsAppIdSchema,
  DefsChannelSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsPagingSchema,
} from '../components'

const t = initTRPC.create()

export const teamIntegrationLogsRouter = t.router({
  getTeamIntegrationLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          app_id: Schema.optionalKey(Schema.String),
          change_type: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          service_id: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            logs: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  admin_app_id: Schema.optionalKey(DefsAppIdSchema),
                  app_id: DefsAppIdSchema,
                  app_type: Schema.String,
                  change_type: Schema.String,
                  channel: Schema.optionalKey(DefsChannelSchema),
                  date: Schema.String,
                  scope: Schema.String,
                  service_id: Schema.optionalKey(Schema.String),
                  service_type: Schema.optionalKey(Schema.String),
                  user_id: DefsUserIdSchema,
                  user_name: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'admin_app_id',
                      'app_id',
                      'app_type',
                      'change_type',
                      'channel',
                      'date',
                      'scope',
                      'service_id',
                      'service_type',
                      'user_id',
                      'user_name',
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
              Object.keys(input).every((key) => ['logs', 'ok', 'paging'].includes(key)),
            ),
          )
          .annotate({
            description: 'Schema for successful response from team.integrationLogs method',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
