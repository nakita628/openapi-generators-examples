import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListVocabularyFiltersResponseSchema, VocabularyFilterNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListVocabularyFiltersRouter = t.router({
  postXAmzTargetTranscribeListVocabularyFilters: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          NameContains: v.intersect([
            VocabularyFilterNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'Returns only the custom vocabulary filters that contain the specified string. The search is not case sensitive.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListVocabularyFiltersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
