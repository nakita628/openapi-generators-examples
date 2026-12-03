import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArtifactsConfigurationSchema,
  CreateMediaCapturePipelineResponseSchema,
  GetMediaCapturePipelineResponseSchema,
  ListMediaCapturePipelinesResponseSchema,
  SourceConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const mediaCapturePipelinesRouter = t.router({
  getMediaCapturePipelines: t.procedure
    .input(
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z.int().min(1).max(99).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListMediaCapturePipelinesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaCapturePipelines: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaCapturePipelinesMediaPipelineId: t.procedure
    .input(
      z.object({
        mediaPipelineId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .output(GetMediaCapturePipelineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaCapturePipelinesMediaPipelineId: t.procedure
    .input(
      z.object({
        mediaPipelineId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
