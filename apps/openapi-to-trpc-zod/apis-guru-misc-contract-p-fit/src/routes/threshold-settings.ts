import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SettingThresholdModelGetSchema, ThresholdModelSchema } from '../components'

const t = initTRPC.create()

export const thresholdSettingsRouter = t.router({
  getThresholdSettings: t.procedure.output(z.array(SettingThresholdModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getThresholdSettingsScope: t.procedure
    .input(z.object({ scope: z.string(), default: z.boolean().default(false).exactOptional() }))
    .output(SettingThresholdModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThresholdSettingsScope: t.procedure.input(z.object({ scope: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchThresholdSettingsScope: t.procedure
    .input(z.object({ scope: z.string(), thresholds: ThresholdModelSchema.exactOptional() }))
    .output(SettingThresholdModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
