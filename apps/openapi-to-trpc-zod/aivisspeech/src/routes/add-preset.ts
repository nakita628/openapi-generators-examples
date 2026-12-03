import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PresetSchema } from '../components'

const t = initTRPC.create()

export const addPresetRouter = t.router({
  postAddPreset: t.procedure
    .input(
      PresetSchema.meta({
        description:
          '新しいプリセット。プリセットIDが既存のものと重複している場合は、新規のプリセットIDが採番されます。',
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
