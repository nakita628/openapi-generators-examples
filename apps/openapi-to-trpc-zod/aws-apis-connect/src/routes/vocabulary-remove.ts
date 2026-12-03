import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteVocabularyResponseSchema } from '../components'

const t = initTRPC.create()

export const vocabularyRemoveRouter = t.router({
  postVocabularyRemoveInstanceIdVocabularyId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        VocabularyId: z.string().min(1).max(500),
      }),
    )
    .output(DeleteVocabularyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
