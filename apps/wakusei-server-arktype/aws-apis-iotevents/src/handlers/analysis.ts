import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ analysisId: type('string') }))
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
    type({
      analysisId: type('string'),
      'nextToken?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      detectorModelDefinition: type({
        'states?': type(StatesSchema).and(
          type('unknown').describe('Information about the states of the detector.'),
        ),
        'initialStateName?': type(StateNameSchema).and(
          type('unknown').describe(
            'The state that is entered at the creation of each detector (instance).',
          ),
        ),
      }).describe('Information that defines how a detector operates.'),
    }),
  )
  .output(StartDetectorModelAnalysisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
