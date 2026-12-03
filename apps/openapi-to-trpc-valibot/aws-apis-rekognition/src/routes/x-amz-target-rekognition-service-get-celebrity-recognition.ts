import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CelebrityRecognitionSortBySchema,
  GetCelebrityRecognitionResponseSchema,
  JobIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetCelebrityRecognitionRouter = t.router({
  postXAmzTargetRekognitionServiceGetCelebrityRecognition: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        JobId: v.intersect([
          JobIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Job identifier for the required celebrity recognition analysis. You can get the job identifer from a call to <code>StartCelebrityRecognition</code>.',
            ),
          ),
        ]),
        SortBy: v.optional(
          v.intersect([
            CelebrityRecognitionSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'Sort to use for celebrities returned in <code>Celebrities</code> field. Specify <code>ID</code> to sort by the celebrity identifier, specify <code>TIMESTAMP</code> to sort by the time the celebrity was recognized.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetCelebrityRecognitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
