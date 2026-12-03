import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListLanguageModelsResponseSchema, ModelNameSchema, ModelStatusSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListLanguageModelsRouter = t.router({
  postXAmzTargetTranscribeListLanguageModels: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          StatusEquals: v.intersect([
            ModelStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                "Returns only custom language models with the specified status. Language models are ordered by creation date, with the newest model first. If you don't include <code>StatusEquals</code>, all custom language models are returned.",
              ),
            ),
          ]),
          NameContains: v.intersect([
            ModelNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'Returns only the custom language models that contain the specified string. The search is not case sensitive.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListLanguageModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
