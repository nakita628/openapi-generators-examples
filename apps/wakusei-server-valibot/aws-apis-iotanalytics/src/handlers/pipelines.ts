import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      pipelineName: v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      reprocessingId: v.string(),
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
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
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
    v.object({
      pipelineName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('The name of the pipeline.'),
      ),
      pipelineActivities: v.pipe(
        v.pipe(v.array(PipelineActivitySchema), v.minLength(1), v.maxLength(25)),
        v.description(
          '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda unctions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description('Metadata which can be used to manage the pipeline.'),
        ),
      ),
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
    v.object({
      pipelineName: v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      pipelineName: v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      pipelineActivities: v.pipe(
        v.pipe(v.array(PipelineActivitySchema), v.minLength(1), v.maxLength(25)),
        v.description(
          '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda functions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
        ),
      ),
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
    v.object({
      pipelineName: v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      pipelineName: v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      startTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            '<p>The start time (inclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>startTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
          ),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            '<p>The end time (exclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>endTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
          ),
        ),
      ),
      channelMessages: v.optional(
        v.pipe(
          v.partial(
            v.object({
              s3Paths: v.intersect([
                S3PathChannelMessagesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Specifies one or more keys that identify the Amazon Simple Storage Service (Amazon S3) objects that save your channel messages.</p> <p>You must use the full path for the key.</p> <p>Example path: <code>channel/mychannel/__dt=2020-02-29 00:00:00/1582940490000_1582940520000_123456789012_mychannel_0_2118.0.json.gz</code> </p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies one or more sets of channel messages.'),
        ),
      ),
    }),
  )
  .output(StartPipelineReprocessingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
