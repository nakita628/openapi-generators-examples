import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ContinuousProjectDocumentSchema,
  DocumentListSchema,
  DocumentSubjectsSchema,
  ListOrderTypeSchema,
  OperationStatusSchema,
  ProgressSchema,
  RegeneratePreviewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      z.object({
        recent: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        type_filter: z
          .enum([
            'ALL',
            'TEXT_DOCUMENTS',
            'PRESENTATIONS',
            'SPREADSHEETS',
            'PDFS',
            'IMAGES',
            'SUBTITLES',
            'DESIGNS',
            'LOCALIZATION',
            'WEB',
            'STYLE_GUIDES',
            'GLOSSARIES',
          ])
          .default('ALL')
          .exactOptional(),
        language_code: z.string().exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
        order_by: z
          .enum(['id', 'updated_at', 'created_at', 'name'])
          .default('updated_at')
          .exactOptional(),
        order_type: ListOrderTypeSchema.default('desc').exactOptional(),
        'with[]': z.array(z.enum(['preview', 'editors'])).exactOptional(),
      }),
    )
    .output(DocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsSubjects: t.procedure.output(z.array(DocumentSubjectsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocumentsDocumentId: t.procedure
    .input(z.object({ documentId: z.string() }))
    .output(ContinuousProjectDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdProgress: t.procedure
    .input(z.object({ documentId: z.number() }))
    .output(ProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdRegeneratePreview: t.procedure
    .input(
      z.object({
        documentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(RegeneratePreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdSimilars: t.procedure
    .input(
      z.object({
        documentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        'with[]': z.array(z.enum(['preview', 'editors'])).exactOptional(),
      }),
    )
    .output(DocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdUseAsDraft: t.procedure
    .input(
      z.object({
        documentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        fromFileId: z.number().exactOptional(),
        fromManualTranslationFileId: z.number().exactOptional(),
        toManualTranslationFileId: z.number().exactOptional(),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdUseAsRegular: t.procedure
    .input(
      z.object({
        documentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        allowOriginalFilePreview: z.boolean().exactOptional(),
        allowReviewInManualEditor: z.boolean().exactOptional(),
        disableInvitations: z.boolean().exactOptional(),
        fromManualTranslationFileId: z.number().exactOptional(),
        hideNumbers: z.boolean().exactOptional(),
        recreate: z.boolean().exactOptional(),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
