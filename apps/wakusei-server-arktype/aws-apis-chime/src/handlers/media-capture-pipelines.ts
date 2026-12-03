import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ArtifactsConfigurationSchema,
  CreateMediaCapturePipelineResponseSchema,
  GetMediaCapturePipelineResponseSchema,
  ListMediaCapturePipelinesResponseSchema,
  SourceConfigurationSchema,
} from '../components'

export const getMediaCapturePipelines = os
  .route({
    method: 'GET',
    path: '/media-capture-pipelines',
    description: 'Returns a list of media capture pipelines.',
    successDescription: 'Success',
  })
  .input(
    type({
      'next-token?': type('string'),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListMediaCapturePipelinesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaCapturePipelines = os
  .route({
    method: 'POST',
    path: '/media-capture-pipelines',
    description: 'Creates a media capture pipeline.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      SourceType: type("'ChimeSdkMeeting'").describe(
        'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
      ),
      SourceArn: type('string')
        .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('ARN of the source from which the media artifacts are captured.'),
      SinkType: type("'S3Bucket'").describe(
        'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
      ),
      SinkArn: type('string')
        .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The ARN of the sink type.'),
      'ClientRequestToken?': type('string')
        .and(/[-_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
        ),
      'ChimeSdkMeetingConfiguration?': type({
        'SourceConfiguration?': type(SourceConfigurationSchema).and(
          type('unknown').describe(
            'The source configuration for a specified media capture pipeline.',
          ),
        ),
        'ArtifactsConfiguration?': type(ArtifactsConfigurationSchema).and(
          type('unknown').describe(
            'The configuration for the artifacts in an Amazon Chime SDK meeting.',
          ),
        ),
      }).describe(
        'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
      ),
    }),
  )
  .output(CreateMediaCapturePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaCapturePipelinesMediaPipelineId = os
  .route({
    method: 'GET',
    path: '/media-capture-pipelines/{mediaPipelineId}',
    description: 'Gets an existing media capture pipeline.',
    successDescription: 'Success',
  })
  .input(
    type({
      mediaPipelineId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
    }),
  )
  .output(GetMediaCapturePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMediaCapturePipelinesMediaPipelineId = os
  .route({
    method: 'DELETE',
    path: '/media-capture-pipelines/{mediaPipelineId}',
    description: 'Deletes the media capture pipeline.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      mediaPipelineId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
