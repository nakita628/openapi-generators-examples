import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListVocabulariesResponseSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListVocabulariesRouter = t.router({
  postXAmzTargetTranscribeListVocabularies: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StateEquals: z
          .intersection(
            VocabularyStateSchema,
            z
              .any()
              .meta({
                description:
                  "Returns only custom vocabularies with the specified state. Vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            VocabularyNameSchema,
            z
              .any()
              .meta({
                description:
                  'Returns only the custom vocabularies that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListVocabulariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
