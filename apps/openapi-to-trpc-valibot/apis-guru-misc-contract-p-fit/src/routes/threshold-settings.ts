import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SettingThresholdModelGetSchema, ThresholdModelSchema } from '../components'

const t = initTRPC.create()

export const thresholdSettingsRouter = t.router({
  getThresholdSettings: t.procedure.output(v.array(SettingThresholdModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getThresholdSettingsScope: t.procedure
    .input(v.object({ scope: v.string(), default: v.optional(v.boolean(), false) }))
    .output(SettingThresholdModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThresholdSettingsScope: t.procedure.input(v.object({ scope: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchThresholdSettingsScope: t.procedure
    .input(v.object({ scope: v.string(), thresholds: v.optional(ThresholdModelSchema) }))
    .output(SettingThresholdModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
