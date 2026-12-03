import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DataRetentionAtomModelSchema, DataRetentionModelSchema } from '../components'

const t = initTRPC.create()

export const dataRetentionSettingsRouter = t.router({
  getDataRetentionSettings: t.procedure.output(z.array(DataRetentionModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataRetentionSettingsLevelId: t.procedure
    .input(z.object({ level: z.string(), id: z.string() }))
    .output(DataRetentionModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataRetentionSettingsLevelId: t.procedure
    .input(z.object({ level: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataRetentionSettingsLevelId: t.procedure
    .input(
      z.object({
        level: z.string(),
        id: z.string(),
        settings: z.array(DataRetentionAtomModelSchema).exactOptional(),
      }),
    )
    .output(DataRetentionModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
