import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CancelPipelineReprocessingResponseSchema,
  CreatePipelineResponseSchema,
  DescribePipelineResponseSchema,
  ListPipelinesResponseSchema,
  PipelineActivitySchema,
  S3PathChannelMessagesSchema,
  StartPipelineReprocessingResponseSchema,
  TagSchema,
} from '../components'

export const deletePipelinesPipelineNameReprocessingReprocessingId = os
  .route({
    method: 'DELETE',
    path: '/pipelines/{pipelineName}/reprocessing/{reprocessingId}',
    description: 'Cancels the reprocessing of data through the pipeline.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      pipelineName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
      reprocessingId: z.string(),
    }),
  )
  .output(CancelPipelineReprocessingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPipelines = os
  .route({
    method: 'GET',
    path: '/pipelines',
    description: 'Retrieves a list of pipelines.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListPipelinesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPipelines = os
  .route({
    method: 'POST',
    path: '/pipelines',
    description:
      'Creates a pipeline. A pipeline consumes messages from a channel and allows you to process the messages before storing them in a data store. You must specify both a <code>channel</code> and a <code>datastore</code> activity and, optionally, as many as 23 additional activities in the <code>pipelineActivities</code> array.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      pipelineName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the pipeline.' }),
      pipelineActivities: z
        .array(PipelineActivitySchema)
        .min(1)
        .max(25)
        .meta({
          description:
            '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda unctions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
        }),
      tags: z
        .array(TagSchema)
        .min(1)
        .max(50)
        .meta({ description: 'Metadata which can be used to manage the pipeline.' })
        .exactOptional(),
    }),
  )
  .output(CreatePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPipelinesPipelineName = os
  .route({
    method: 'GET',
    path: '/pipelines/{pipelineName}',
    description: 'Retrieves information about a pipeline.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      pipelineName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
    }),
  )
  .output(DescribePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPipelinesPipelineName = os
  .route({
    method: 'PUT',
    path: '/pipelines/{pipelineName}',
    description:
      'Updates the settings of a pipeline. You must specify both a <code>channel</code> and a <code>datastore</code> activity and, optionally, as many as 23 additional activities in the <code>pipelineActivities</code> array.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      pipelineName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
      pipelineActivities: z
        .array(PipelineActivitySchema)
        .min(1)
        .max(25)
        .meta({
          description:
            '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda functions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePipelinesPipelineName = os
  .route({
    method: 'DELETE',
    path: '/pipelines/{pipelineName}',
    description: 'Deletes the specified pipeline.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      pipelineName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPipelinesPipelineNameReprocessing = os
  .route({
    method: 'POST',
    path: '/pipelines/{pipelineName}/reprocessing',
    description: 'Starts the reprocessing of raw message data through the pipeline.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      pipelineName: z
        .string()
        .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .min(1)
        .max(128),
      startTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            '<p>The start time (inclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>startTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
        })
        .exactOptional(),
      endTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            '<p>The end time (exclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>endTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
        })
        .exactOptional(),
      channelMessages: z
        .object({
          s3Paths: z
            .intersection(
              S3PathChannelMessagesSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Specifies one or more keys that identify the Amazon Simple Storage Service (Amazon S3) objects that save your channel messages.</p> <p>You must use the full path for the key.</p> <p>Example path: <code>channel/mychannel/__dt=2020-02-29 00:00:00/1582940490000_1582940520000_123456789012_mychannel_0_2118.0.json.gz</code> </p>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Specifies one or more sets of channel messages.' })
        .exactOptional(),
    }),
  )
  .output(StartPipelineReprocessingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
