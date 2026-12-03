import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PresetSchema } from '../components'

const t = initTRPC.create()

export const addPresetRouter = t.router({
  postAddPreset: t.procedure
    .input(
      v.pipe(
        PresetSchema,
        v.description(
          '新しいプリセット。プリセットIDが既存のものと重複している場合は、新規のプリセットIDが採番されます。',
        ),
      ),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
