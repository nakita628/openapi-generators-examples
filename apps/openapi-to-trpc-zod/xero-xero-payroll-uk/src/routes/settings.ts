import { initTRPC, TRPCError } from '@trpc/server'
import { SettingsSchema, TrackingCategoriesSchema } from '../components'

const t = initTRPC.create()

export const SettingsRouter = t.router({
  getSettings: t.procedure.output(SettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsTrackingCategories: t.procedure.output(TrackingCategoriesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
