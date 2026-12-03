import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const pipelinesRouter = t.router({
  deletePipelinesPipelineNameReprocessingReprocessingId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPipelines: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListPipelinesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPipelines: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPipelinesPipelineName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPipelinesPipelineName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePipelinesPipelineName: t.procedure
    .input(
      z.object({
        pipelineName: z
          .string()
          .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPipelinesPipelineNameReprocessing: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
