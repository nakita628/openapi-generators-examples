import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DashboardSettingsModelGetSchema,
  DashboardSettingsModelPatchSchema,
  ReviewSettingsModelGetSchema,
  ReviewSettingsModelPatchSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsDashboard: t.procedure
    .input(
      z.object({
        scope: z.string().exactOptional(),
        full: z.boolean().default(false).exactOptional(),
      }),
    )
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
    .input(
      z.object({
        scope: z.string().exactOptional(),
        full: z.boolean().default(false).exactOptional(),
      }),
    )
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
