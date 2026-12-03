import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AlertGroupingSettingSchema } from '../components'

const t = initTRPC.create()

export const alertGroupingSettingsRouter = t.router({
  getAlertGroupingSettings: t.procedure
    .input(
      v.object({
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        total: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        'service_ids[]': v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.object({
        alert_grouping_settings: v.pipe(
          v.array(AlertGroupingSettingSchema),
          v.description('The list of alert grouping settings your account has.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertGroupingSettings: t.procedure
    .input(v.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .output(v.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertGroupingSettingsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAlertGroupingSettingsId: t.procedure
    .input(v.object({ id: v.string(), alert_grouping_setting: AlertGroupingSettingSchema }))
    .output(v.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAlertGroupingSettingsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
