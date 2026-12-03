import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ analysisId: v.string() }))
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
    v.object({
      analysisId: v.string(),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
