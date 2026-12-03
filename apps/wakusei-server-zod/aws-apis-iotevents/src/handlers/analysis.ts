import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeDetectorModelAnalysisResponseSchema,
  GetDetectorModelAnalysisResultsResponseSchema,
  StartDetectorModelAnalysisResponseSchema,
  StateNameSchema,
  StatesSchema,
} from '../components'

export const getAnalysisDetectorModelsAnalysisId = os
  .route({
    method: 'GET',
    path: '/analysis/detector-models/{analysisId}',
    description:
      '<p>Retrieves runtime information about a detector model analysis.</p> <note> <p>After AWS IoT Events starts analyzing your detector model, you have up to 24 hours to retrieve the analysis results.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ analysisId: z.string() }))
  .output(DescribeDetectorModelAnalysisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysisDetectorModelsAnalysisIdResults = os
  .route({
    method: 'GET',
    path: '/analysis/detector-models/{analysisId}/results',
    description:
      '<p>Retrieves one or more analysis results of the detector model.</p> <note> <p>After AWS IoT Events starts analyzing your detector model, you have up to 24 hours to retrieve the analysis results.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      analysisId: z.string(),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(GetDetectorModelAnalysisResultsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalysisDetectorModels = os
  .route({
    method: 'POST',
    path: '/analysis/detector-models/',
    description:
      'Performs an analysis of your detector model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-analyze-api.html">Troubleshooting a detector model</a> in the <i>AWS IoT Events Developer Guide</i>.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
