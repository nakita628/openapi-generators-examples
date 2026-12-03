import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'next-token': v.optional(v.string()),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(99),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      SourceType: v.pipe(
        v.literal('ChimeSdkMeeting'),
        v.description(
          'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
        ),
      ),
      SourceArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description('ARN of the source from which the media artifacts are captured.'),
      ),
      SinkType: v.pipe(
        v.literal('S3Bucket'),
        v.description(
          'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
        ),
      ),
      SinkArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description('The ARN of the sink type.'),
      ),
      ClientRequestToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description(
            'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
          ),
        ),
      ),
      ChimeSdkMeetingConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              SourceConfiguration: v.intersect([
                SourceConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description('The source configuration for a specified media capture pipeline.'),
                ),
              ]),
              ArtifactsConfiguration: v.intersect([
                ArtifactsConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The configuration for the artifacts in an Amazon Chime SDK meeting.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
          ),
        ),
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
    v.object({
      mediaPipelineId: v.pipe(
        v.string(),
        v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      ),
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
    v.object({
      mediaPipelineId: v.pipe(
        v.string(),
        v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
