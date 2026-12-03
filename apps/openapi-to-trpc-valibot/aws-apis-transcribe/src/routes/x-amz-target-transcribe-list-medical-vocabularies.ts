import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListMedicalVocabulariesResponseSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListMedicalVocabulariesRouter = t.router({
  postXAmzTargetTranscribeListMedicalVocabularies: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          StateEquals: v.intersect([
            VocabularyStateSchema,
            v.pipe(
              v.any(),
              v.description(
                "Returns only custom medical vocabularies with the specified state. Custom vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
              ),
            ),
          ]),
          NameContains: v.intersect([
            VocabularyNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'Returns only the custom medical vocabularies that contain the specified string. The search is not case sensitive.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListMedicalVocabulariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
