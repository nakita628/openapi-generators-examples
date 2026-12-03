import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        data_type: v.optional(v.string(), 'document'),
        document_ids: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['abcdef123456789abcdef123'] }))),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsQueryQueryType: t.procedure
    .input(
      v.object({
        query_type: v.string(),
        filter: v.optional(FilterModelSchema),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.metadata({ examples: ['inbox'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentId: t.procedure.input(v.object({ document_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteDocumentsDocumentId: t.procedure
    .input(
      v.object({ document_id: v.string(), how: v.optional(v.picklist(['FULL', 'SOURCE_FILES'])) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdCompareVersions: t.procedure
    .input(
      v.object({
        document_id: v.string(),
        cmp_version_1: v.string(),
        cmp_version_2: v.string(),
        name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdCustomOutput: t.procedure
    .input(v.object({ document_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdFeedback: t.procedure
    .input(
      v.object({
        document_id: v.string(),
        annotations: v.optional(AnnotationsSchema),
        cmp_version: v.optional(v.string()),
        evaluate: v.optional(v.boolean(), true),
        lines: v.optional(LinesSchema),
        name: v.optional(v.string()),
        sections: v.optional(v.array(SectionAtomSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdLastVersion: t.procedure
    .input(
      v.object({
        document_id: v.string(),
        name: v.optional(v.string()),
        source: v.optional(v.string()),
        is_evaluated: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdOriginalFile: t.procedure
    .input(v.object({ document_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdPagePageRange: t.procedure
    .input(v.object({ page_range: v.string(), document_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdPageThumbnailPageRange: t.procedure
    .input(v.object({ document_id: v.string(), page_range: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdProcessTableAnnotation: t.procedure
    .input(
      v.object({
        document_id: v.string(),
        bottom_right: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(3))),
        columns: v.optional(v.array(ColumnBoundSchema)),
        first_row_y_bounds: v.optional(
          v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
        ),
        header_bottom_y: v.optional(v.pipe(v.number(), v.integer())),
        name: v.optional(v.string()),
        top_left: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(3))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdReprocess: t.procedure
    .input(
      v.object({
        document_id: v.string(),
        name: v.optional(v.string(), 'reprocessed'),
        reviewer: v.optional(v.picklist(['Human', 'Machine']), 'Machine'),
      }),
    )
    .output(DocumentModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdReversePageRange: t.procedure
    .input(v.object({ page_range: v.string(), document_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdStatusData: t.procedure
    .input(
      v.object({
        document_id: v.string(),
        escalate: v.optional(StateModelGetSchema),
        last_version: v.optional(v.string()),
        lock: v.optional(StateModelGetSchema),
        opened_by: v.optional(StateModelGetSchema),
        reject: v.optional(StateModelGetSchema),
        status_data: v.optional(StatusDataModelSchema),
        submitted: v.optional(StateModelGetSchema),
        timings: v.optional(TimingsModelGetSchema),
      }),
    )
    .output(DocumentModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdText: t.procedure.input(v.object({ document_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocumentsDocumentIdWorkflow: t.procedure
    .input(v.object({ document_id: v.string() }))
    .output(WorkflowModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsInboxId: t.procedure.input(v.object({ inbox_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDocumentsInboxIdCopyInbox: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        document_ids: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['abcdef123456789abcdef123'] }))),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDocumentsInboxIdMoveInbox: t.procedure
    .input(
      v.object({
        inbox_id: v.string(),
        document_ids: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['abcdef123456789abcdef123'] }))),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
