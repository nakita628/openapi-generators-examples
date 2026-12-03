import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ analysisId: z.string() }))
    .output(DescribeDetectorModelAnalysisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysisDetectorModelsAnalysisIdResults: t.procedure
    .input(
      z.object({
        analysisId: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
      }),
    )
    .output(GetDetectorModelAnalysisResultsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysisDetectorModels: t.procedure
    .input(
      z.object({
        detectorModelDefinition: z
          .object({
            states: z
              .intersection(
                StatesSchema,
                z.any().meta({ description: 'Information about the states of the detector.' }),
              )
              .exactOptional(),
            initialStateName: z
              .intersection(
                StateNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The state that is entered at the creation of each detector (instance).',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that defines how a detector operates.' }),
      }),
    )
    .output(StartDetectorModelAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
