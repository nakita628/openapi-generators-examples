import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SettingsSchema, TrackingCategoriesSchema } from '../components'

const t = initTRPC.create()

export const SettingsRouter = t.router({
  getSettings: t.procedure.output(Schema.toStandardSchemaV1(SettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsTrackingCategories: t.procedure
    .output(Schema.toStandardSchemaV1(TrackingCategoriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
