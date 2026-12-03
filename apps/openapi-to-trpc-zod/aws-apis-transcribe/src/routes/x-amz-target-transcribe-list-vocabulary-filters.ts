import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListVocabularyFiltersResponseSchema, VocabularyFilterNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListVocabularyFiltersRouter = t.router({
  postXAmzTargetTranscribeListVocabularyFilters: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        NameContains: z
          .intersection(
            VocabularyFilterNameSchema,
            z
              .any()
              .meta({
                description:
                  'Returns only the custom vocabulary filters that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListVocabularyFiltersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
