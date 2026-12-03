import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonIdSchema,
  CommonMetadataSchema,
  CommonStringOrStringArraySchema,
  CommonVersionNumberSchema,
  IngestCommonPipelineSchema,
  IngestCommonProcessorContainerSchema,
  IngestSimulateDocumentSchema,
  IngestSimulatePipelineSimulationSchema,
} from '../components'

export const getIngestPipeline = os
  .route({ method: 'GET', path: '/_ingest/pipeline', description: 'Returns an ingest pipeline.' })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IngestCommonPipelineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestPipelineSimulate = os
  .route({
    method: 'GET',
    path: '/_ingest/pipeline/_simulate',
    description: 'Simulates an ingest pipeline with example documents.',
  })
  .input(
    z.object({
      verbose: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      docs: z
        .array(IngestSimulateDocumentSchema)
        .meta({ description: 'A list of sample documents to test in the pipeline.' })
        .exactOptional(),
      pipeline: IngestCommonPipelineSchema.exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(IngestSimulatePipelineSimulationSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngestPipelineSimulate = os
  .route({
    method: 'POST',
    path: '/_ingest/pipeline/_simulate',
    description: 'Simulates an ingest pipeline with example documents.',
  })
  .input(
    z.object({
      verbose: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      docs: z
        .array(IngestSimulateDocumentSchema)
        .meta({ description: 'A list of sample documents to test in the pipeline.' })
        .exactOptional(),
      pipeline: IngestCommonPipelineSchema.exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(IngestSimulatePipelineSimulationSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestPipelineId = os
  .route({
    method: 'GET',
    path: '/_ingest/pipeline/{id}',
    description: 'Returns an ingest pipeline.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IngestCommonPipelineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIngestPipelineId = os
  .route({
    method: 'PUT',
    path: '/_ingest/pipeline/{id}',
    description: 'Creates or updates an ingest pipeline.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      _meta: CommonMetadataSchema.exactOptional(),
      description: z
        .string()
        .meta({ description: 'The description for the ingest pipeline.' })
        .exactOptional(),
      on_failure: z
        .array(IngestCommonProcessorContainerSchema)
        .meta({
          description:
            "The new processor to run immediately after another processor fails. The processors specified in the `on_failure` parameter run sequentially in the order specified. \nIf no pipeline are specified in `on_failure` array is specified, OpenSearch will not attempt to run the pipeline's remaining processors.",
        })
        .exactOptional(),
      processors: z
        .array(IngestCommonProcessorContainerSchema)
        .meta({
          description:
            'The processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
        })
        .exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIngestPipelineId = os
  .route({
    method: 'DELETE',
    path: '/_ingest/pipeline/{id}',
    description: 'Deletes an ingest pipeline.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestPipelineIdSimulate = os
  .route({
    method: 'GET',
    path: '/_ingest/pipeline/{id}/_simulate',
    description: 'Simulates an ingest pipeline with example documents.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      verbose: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      docs: z
        .array(IngestSimulateDocumentSchema)
        .meta({ description: 'A list of sample documents to test in the pipeline.' })
        .exactOptional(),
      pipeline: IngestCommonPipelineSchema.exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(IngestSimulatePipelineSimulationSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIngestPipelineIdSimulate = os
  .route({
    method: 'POST',
    path: '/_ingest/pipeline/{id}/_simulate',
    description: 'Simulates an ingest pipeline with example documents.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      verbose: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      docs: z
        .array(IngestSimulateDocumentSchema)
        .meta({ description: 'A list of sample documents to test in the pipeline.' })
        .exactOptional(),
      pipeline: IngestCommonPipelineSchema.exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(IngestSimulatePipelineSimulationSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIngestProcessorGrok = os
  .route({
    method: 'GET',
    path: '/_ingest/processor/grok',
    description: 'Returns a list of built-in grok patterns.',
  })
  .input(
    z.object({
      s: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ patterns: z.record(z.string(), z.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
