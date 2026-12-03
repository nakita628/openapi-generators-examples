import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteVocabularyResponseSchema } from '../components'

const t = initTRPC.create()

export const vocabularyRemoveRouter = t.router({
  postVocabularyRemoveInstanceIdVocabularyId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        VocabularyId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      }),
    )
    .output(DeleteVocabularyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
