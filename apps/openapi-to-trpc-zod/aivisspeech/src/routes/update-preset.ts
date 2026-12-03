import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PresetSchema } from '../components'

const t = initTRPC.create()

export const updatePresetRouter = t.router({
  postUpdatePreset: t.procedure
    .input(
      PresetSchema.meta({
        description: '更新するプリセット。プリセットIDが更新対象と一致している必要があります。',
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
