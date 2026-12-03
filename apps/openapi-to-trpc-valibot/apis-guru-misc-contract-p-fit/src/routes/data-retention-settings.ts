import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DataRetentionAtomModelSchema, DataRetentionModelSchema } from '../components'

const t = initTRPC.create()

export const dataRetentionSettingsRouter = t.router({
  getDataRetentionSettings: t.procedure.output(v.array(DataRetentionModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataRetentionSettingsLevelId: t.procedure
    .input(v.object({ level: v.string(), id: v.string() }))
    .output(DataRetentionModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataRetentionSettingsLevelId: t.procedure
    .input(v.object({ level: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataRetentionSettingsLevelId: t.procedure
    .input(
      v.object({
        level: v.string(),
        id: v.string(),
        settings: v.optional(v.array(DataRetentionAtomModelSchema)),
      }),
    )
    .output(DataRetentionModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
