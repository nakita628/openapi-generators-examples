import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CelebrityRecognitionSortBySchema,
  GetCelebrityRecognitionResponseSchema,
  JobIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetCelebrityRecognitionRouter = t.router({
  postXAmzTargetRekognitionServiceGetCelebrityRecognition: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        JobId: z.intersection(
          JobIdSchema,
          z
            .any()
            .meta({
              description:
                'Job identifier for the required celebrity recognition analysis. You can get the job identifer from a call to <code>StartCelebrityRecognition</code>.',
            }),
        ),
        SortBy: z
          .intersection(
            CelebrityRecognitionSortBySchema,
            z
              .any()
              .meta({
                description:
                  'Sort to use for celebrities returned in <code>Celebrities</code> field. Specify <code>ID</code> to sort by the celebrity identifier, specify <code>TIMESTAMP</code> to sort by the time the celebrity was recognized.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetCelebrityRecognitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
