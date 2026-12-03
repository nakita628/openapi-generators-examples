import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const ingestRouter = t.router({
  getIngestPipeline: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IngestCommonPipelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestPipelineSimulate: t.procedure
    .input(
      z.object({
        verbose: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngestPipelineSimulate: t.procedure
    .input(
      z.object({
        verbose: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestPipelineId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IngestCommonPipelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIngestPipelineId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIngestPipelineId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestPipelineIdSimulate: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        verbose: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngestPipelineIdSimulate: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        verbose: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestProcessorGrok: t.procedure
    .input(
      z.object({
        s: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ patterns: z.record(z.string(), z.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
