import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeDetectorModelAnalysisResponseSchema,
  GetDetectorModelAnalysisResultsResponseSchema,
  StartDetectorModelAnalysisResponseSchema,
  StateNameSchema,
  StatesSchema,
} from '../components'

const t = initTRPC.create()

export const analysisRouter = t.router({
  getAnalysisDetectorModelsAnalysisId: t.procedure
    .input(v.object({ analysisId: v.string() }))
    .output(DescribeDetectorModelAnalysisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysisDetectorModelsAnalysisIdResults: t.procedure
    .input(
      v.object({
        analysisId: v.string(),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GetDetectorModelAnalysisResultsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysisDetectorModels: t.procedure
    .input(
      v.object({
        detectorModelDefinition: v.pipe(
          v.partial(
            v.object({
              states: v.intersect([
                StatesSchema,
                v.pipe(v.any(), v.description('Information about the states of the detector.')),
              ]),
              initialStateName: v.intersect([
                StateNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The state that is entered at the creation of each detector (instance).',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information that defines how a detector operates.'),
        ),
      }),
    )
    .output(StartDetectorModelAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
