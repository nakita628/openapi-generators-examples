import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AlertGroupingSettingSchema } from '../components'

const t = initTRPC.create()

export const alertGroupingSettingsRouter = t.router({
  getAlertGroupingSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'service_ids[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alert_grouping_settings: Schema.Array(AlertGroupingSettingSchema).annotate({
            description: 'The list of alert grouping settings your account has.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertGroupingSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ alert_grouping_setting: AlertGroupingSettingSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ alert_grouping_setting: AlertGroupingSettingSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertGroupingSettingsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ alert_grouping_setting: AlertGroupingSettingSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAlertGroupingSettingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, alert_grouping_setting: AlertGroupingSettingSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ alert_grouping_setting: AlertGroupingSettingSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAlertGroupingSettingsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
