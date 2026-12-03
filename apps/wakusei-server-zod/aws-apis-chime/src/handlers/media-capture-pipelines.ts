import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'next-token': z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(99),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      SourceType: z
        .literal('ChimeSdkMeeting')
        .meta({
          description:
            'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
        }),
      SourceArn: z
        .string()
        .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
        .min(1)
        .max(1024)
        .meta({ description: 'ARN of the source from which the media artifacts are captured.' }),
      SinkType: z
        .literal('S3Bucket')
        .meta({
          description:
            'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
        }),
      SinkArn: z
        .string()
        .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
        .min(1)
        .max(1024)
        .meta({ description: 'The ARN of the sink type.' }),
      ClientRequestToken: z
        .string()
        .regex(/[-_a-zA-Z0-9]*/)
        .min(2)
        .max(64)
        .meta({
          description:
            'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
        })
        .exactOptional(),
      ChimeSdkMeetingConfiguration: z
        .object({
          SourceConfiguration: z
            .intersection(
              SourceConfigurationSchema,
              z
                .any()
                .meta({
                  description: 'The source configuration for a specified media capture pipeline.',
                }),
            )
            .exactOptional(),
          ArtifactsConfiguration: z
            .intersection(
              ArtifactsConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'The configuration for the artifacts in an Amazon Chime SDK meeting.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
        })
        .exactOptional(),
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
    z.object({
      mediaPipelineId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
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
    z.object({
      mediaPipelineId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
