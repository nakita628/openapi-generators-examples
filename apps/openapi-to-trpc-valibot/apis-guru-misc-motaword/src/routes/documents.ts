import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        recent: v.optional(v.boolean()),
        search: v.optional(v.string()),
        type_filter: v.optional(
          v.picklist([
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
          ]),
          'ALL',
        ),
        language_code: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          1n,
        ),
        per_page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          10n,
        ),
        order_by: v.optional(v.picklist(['id', 'updated_at', 'created_at', 'name']), 'updated_at'),
        order_type: v.optional(ListOrderTypeSchema, 'desc'),
        'with[]': v.optional(v.array(v.picklist(['preview', 'editors']))),
      }),
    )
    .output(DocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsSubjects: t.procedure.output(v.array(DocumentSubjectsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocumentsDocumentId: t.procedure
    .input(v.object({ documentId: v.string() }))
    .output(ContinuousProjectDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdProgress: t.procedure
    .input(v.object({ documentId: v.number() }))
    .output(ProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdRegeneratePreview: t.procedure
    .input(
      v.object({
        documentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(RegeneratePreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdSimilars: t.procedure
    .input(
      v.object({
        documentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          1n,
        ),
        'with[]': v.optional(v.array(v.picklist(['preview', 'editors']))),
      }),
    )
    .output(DocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdUseAsDraft: t.procedure
    .input(
      v.object({
        documentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fromFileId: v.optional(v.number()),
        fromManualTranslationFileId: v.optional(v.number()),
        toManualTranslationFileId: v.optional(v.number()),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdUseAsRegular: t.procedure
    .input(
      v.object({
        documentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        allowOriginalFilePreview: v.optional(v.boolean()),
        allowReviewInManualEditor: v.optional(v.boolean()),
        disableInvitations: v.optional(v.boolean()),
        fromManualTranslationFileId: v.optional(v.number()),
        hideNumbers: v.optional(v.boolean()),
        recreate: v.optional(v.boolean()),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
