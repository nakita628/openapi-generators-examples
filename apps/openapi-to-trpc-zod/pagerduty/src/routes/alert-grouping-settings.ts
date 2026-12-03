import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AlertGroupingSettingSchema } from '../components'

const t = initTRPC.create()

export const alertGroupingSettingsRouter = t.router({
  getAlertGroupingSettings: t.procedure
    .input(
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        limit: z.int().exactOptional(),
        'service_ids[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        alert_grouping_settings: z
          .array(AlertGroupingSettingSchema)
          .meta({ description: 'The list of alert grouping settings your account has.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertGroupingSettings: t.procedure
    .input(z.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .output(z.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertGroupingSettingsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAlertGroupingSettingsId: t.procedure
    .input(z.object({ id: z.string(), alert_grouping_setting: AlertGroupingSettingSchema }))
    .output(z.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAlertGroupingSettingsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
