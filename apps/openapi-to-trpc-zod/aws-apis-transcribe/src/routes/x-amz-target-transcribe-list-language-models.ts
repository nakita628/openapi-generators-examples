import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListLanguageModelsResponseSchema, ModelNameSchema, ModelStatusSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListLanguageModelsRouter = t.router({
  postXAmzTargetTranscribeListLanguageModels: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StatusEquals: z
          .intersection(
            ModelStatusSchema,
            z
              .any()
              .meta({
                description:
                  "Returns only custom language models with the specified status. Language models are ordered by creation date, with the newest model first. If you don't include <code>StatusEquals</code>, all custom language models are returned.",
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            ModelNameSchema,
            z
              .any()
              .meta({
                description:
                  'Returns only the custom language models that contain the specified string. The search is not case sensitive.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLanguageModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
