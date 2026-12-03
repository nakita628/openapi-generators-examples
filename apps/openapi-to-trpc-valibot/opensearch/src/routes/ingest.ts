import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), IngestCommonPipelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestPipelineSimulate: t.procedure
    .input(
      v.object({
        verbose: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        docs: v.optional(
          v.pipe(
            v.array(IngestSimulateDocumentSchema),
            v.description('A list of sample documents to test in the pipeline.'),
          ),
        ),
        pipeline: v.optional(IngestCommonPipelineSchema),
      }),
    )
    .output(v.object({ docs: v.array(IngestSimulatePipelineSimulationSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngestPipelineSimulate: t.procedure
    .input(
      v.object({
        verbose: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        docs: v.optional(
          v.pipe(
            v.array(IngestSimulateDocumentSchema),
            v.description('A list of sample documents to test in the pipeline.'),
          ),
        ),
        pipeline: v.optional(IngestCommonPipelineSchema),
      }),
    )
    .output(v.object({ docs: v.array(IngestSimulatePipelineSimulationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestPipelineId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), IngestCommonPipelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIngestPipelineId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        _meta: v.optional(CommonMetadataSchema),
        description: v.optional(
          v.pipe(v.string(), v.description('The description for the ingest pipeline.')),
        ),
        on_failure: v.optional(
          v.pipe(
            v.array(IngestCommonProcessorContainerSchema),
            v.description(
              "The new processor to run immediately after another processor fails. The processors specified in the `on_failure` parameter run sequentially in the order specified. \nIf no pipeline are specified in `on_failure` array is specified, OpenSearch will not attempt to run the pipeline's remaining processors.",
            ),
          ),
        ),
        processors: v.optional(
          v.pipe(
            v.array(IngestCommonProcessorContainerSchema),
            v.description(
              'The processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
            ),
          ),
        ),
        version: v.optional(CommonVersionNumberSchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIngestPipelineId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestPipelineIdSimulate: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        verbose: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        docs: v.optional(
          v.pipe(
            v.array(IngestSimulateDocumentSchema),
            v.description('A list of sample documents to test in the pipeline.'),
          ),
        ),
        pipeline: v.optional(IngestCommonPipelineSchema),
      }),
    )
    .output(v.object({ docs: v.array(IngestSimulatePipelineSimulationSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngestPipelineIdSimulate: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        verbose: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        docs: v.optional(
          v.pipe(
            v.array(IngestSimulateDocumentSchema),
            v.description('A list of sample documents to test in the pipeline.'),
          ),
        ),
        pipeline: v.optional(IngestCommonPipelineSchema),
      }),
    )
    .output(v.object({ docs: v.array(IngestSimulatePipelineSimulationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestProcessorGrok: t.procedure
    .input(
      v.object({
        s: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.object({ patterns: v.record(v.string(), v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
