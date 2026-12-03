import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AnnotationsSchema,
  ColumnBoundSchema,
  CustomOutputPostSchema,
  DocumentModelGetSchema,
  EnrichmentModelPostSchema,
  FilterModelSchema,
  LinesSchema,
  SectionAtomSchema,
  StateModelGetSchema,
  StatusDataModelSchema,
  TimingsModelGetSchema,
  WorkflowModelSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  postDocuments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDocumentsCustomOutput: t.procedure.input(CustomOutputPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDocumentsEnrich: t.procedure.input(EnrichmentModelPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDocumentsFileQueryDataType: t.procedure
    .input(
      z.object({
        data_type: z.string().default('document'),
        document_ids: z
          .array(z.string().meta({ examples: ['abcdef123456789abcdef123'] }))
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsQueryQueryType: t.procedure
    .input(
      z.object({
        query_type: z.string(),
        filter: FilterModelSchema.exactOptional(),
        type: z
          .enum([
            'inbox',
            'get-todo-count',
            'get-todo-escalated-count',
            'get-oldest-todo',
            'get-oldest-escalated-todo',
            'get-finished-me',
            'get-finished-team',
            'next-document',
            'prev-document',
            'get-next-uuid',
            'avg-time',
          ])
          .meta({ examples: ['inbox'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentId: t.procedure.input(z.object({ document_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteDocumentsDocumentId: t.procedure
    .input(
      z.object({ document_id: z.string(), how: z.enum(['FULL', 'SOURCE_FILES']).exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdCompareVersions: t.procedure
    .input(
      z.object({
        document_id: z.string(),
        cmp_version_1: z.string(),
        cmp_version_2: z.string(),
        name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdCustomOutput: t.procedure
    .input(z.object({ document_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdFeedback: t.procedure
    .input(
      z.object({
        document_id: z.string(),
        annotations: AnnotationsSchema.exactOptional(),
        cmp_version: z.string().exactOptional(),
        evaluate: z.boolean().default(true).exactOptional(),
        lines: LinesSchema.exactOptional(),
        name: z.string().exactOptional(),
        sections: z.array(SectionAtomSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdLastVersion: t.procedure
    .input(
      z.object({
        document_id: z.string(),
        name: z.string().exactOptional(),
        source: z.string().exactOptional(),
        is_evaluated: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdOriginalFile: t.procedure
    .input(z.object({ document_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdPagePageRange: t.procedure
    .input(z.object({ page_range: z.string(), document_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdPageThumbnailPageRange: t.procedure
    .input(z.object({ document_id: z.string(), page_range: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdProcessTableAnnotation: t.procedure
    .input(
      z.object({
        document_id: z.string(),
        bottom_right: z.array(z.int()).length(3).exactOptional(),
        columns: z.array(ColumnBoundSchema).exactOptional(),
        first_row_y_bounds: z.array(z.int()).length(2).exactOptional(),
        header_bottom_y: z.int().exactOptional(),
        name: z.string().exactOptional(),
        top_left: z.array(z.int()).length(3).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdReprocess: t.procedure
    .input(
      z.object({
        document_id: z.string(),
        name: z.string().default('reprocessed').exactOptional(),
        reviewer: z.enum(['Human', 'Machine']).default('Machine').exactOptional(),
      }),
    )
    .output(DocumentModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdReversePageRange: t.procedure
    .input(z.object({ page_range: z.string(), document_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdStatusData: t.procedure
    .input(
      z.object({
        document_id: z.string(),
        escalate: StateModelGetSchema.exactOptional(),
        last_version: z.string().exactOptional(),
        lock: StateModelGetSchema.exactOptional(),
        opened_by: StateModelGetSchema.exactOptional(),
        reject: StateModelGetSchema.exactOptional(),
        status_data: StatusDataModelSchema.exactOptional(),
        submitted: StateModelGetSchema.exactOptional(),
        timings: TimingsModelGetSchema.exactOptional(),
      }),
    )
    .output(DocumentModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdText: t.procedure.input(z.object({ document_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocumentsDocumentIdWorkflow: t.procedure
    .input(z.object({ document_id: z.string() }))
    .output(WorkflowModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsInboxId: t.procedure.input(z.object({ inbox_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDocumentsInboxIdCopyInbox: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        document_ids: z
          .array(z.string().meta({ examples: ['abcdef123456789abcdef123'] }))
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDocumentsInboxIdMoveInbox: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        document_ids: z
          .array(z.string().meta({ examples: ['abcdef123456789abcdef123'] }))
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
