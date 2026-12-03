import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DashboardSettingsModelGetSchema,
  DashboardSettingsModelPatchSchema,
  ReviewSettingsModelGetSchema,
  ReviewSettingsModelPatchSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsDashboard: t.procedure
    .input(v.object({ scope: v.optional(v.string()), full: v.optional(v.boolean(), false) }))
    .output(DashboardSettingsModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsDashboard: t.procedure
    .input(DashboardSettingsModelPatchSchema)
    .output(DashboardSettingsModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsReview: t.procedure
    .input(v.object({ scope: v.optional(v.string()), full: v.optional(v.boolean(), false) }))
    .output(ReviewSettingsModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsReview: t.procedure
    .input(ReviewSettingsModelPatchSchema)
    .output(ReviewSettingsModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
