import { os } from '@orpc/server'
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

export const getDocuments = os
  .route({
    method: 'GET',
    path: '/documents',
    tags: ['Document'],
    summary: 'View your documents',
    description:
      'View a list of files and documents that you have translations for. This endpoint lets you view your MotaWord account as a multilingual translated file repository, without needing to go through your projects to interact with files in them.',
    successDescription: 'Document list',
  })
  .input(
    z.object({
      recent: z.stringbool().exactOptional(),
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
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      order_by: z
        .enum(['id', 'updated_at', 'created_at', 'name'])
        .default('updated_at')
        .exactOptional(),
      order_type: ListOrderTypeSchema.default('desc').exactOptional(),
      'with[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['preview', 'editors'])),
        )
        .exactOptional(),
    }),
  )
  .output(DocumentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsSubjects = os
  .route({
    method: 'GET',
    path: '/documents/subjects',
    tags: ['Document'],
    summary: 'Get a list of subjects of projects',
    description: 'Get a list of subjects of projects',
    successDescription: 'List of subjects of all projects.',
  })
  .output(z.array(DocumentSubjectsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentId = os
  .route({
    method: 'GET',
    path: '/documents/{documentId}',
    tags: ['Document'],
    summary: 'View a single document',
    description: 'View a single document from your MotaWord account with its translation info.',
    successDescription: 'Document',
  })
  .input(z.object({ documentId: z.string() }))
  .output(ContinuousProjectDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentIdProgress = os
  .route({
    method: 'GET',
    path: '/documents/{documentId}/progress',
    tags: ['Document'],
    summary: 'View a document translation progress',
    description:
      'View the translation or proofreading progress of a document in your account. You can also track the progress of a document under the project that it was ordered with.',
    successDescription: 'Progress information',
  })
  .input(
    z.object({
      documentId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(ProgressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsDocumentIdRegeneratePreview = os
  .route({
    method: 'POST',
    path: '/documents/{documentId}/regenerate_preview',
    tags: ['Document'],
    summary: 'Regenerate preview and return preview URL for given file',
    description: 'Regenerate preview and return preview URL for given file',
    successDescription: 'RegeneratePreviewResponse',
  })
  .input(z.object({ documentId: z.coerce.bigint().pipe(z.int64()) }))
  .output(RegeneratePreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentIdSimilars = os
  .route({
    method: 'GET',
    path: '/documents/{documentId}/similars',
    tags: ['Document'],
    summary: 'Find documents similar to this document.',
    description:
      'Find documents similar to this document. Optionally, include translation information.',
    successDescription: 'Document list',
  })
  .input(
    z.object({
      documentId: z.coerce.bigint().pipe(z.int64()),
      per_page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      'with[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['preview', 'editors'])),
        )
        .exactOptional(),
    }),
  )
  .output(DocumentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsDocumentIdUseAsDraft = os
  .route({
    method: 'POST',
    path: '/documents/{documentId}/use_as_draft',
    tags: ['Document'],
    summary:
      'Use the translation of given source manual document as manual draft source for the given target document.',
    description:
      'Use the translation of given source manual document as manual draft source for the given target document.',
    successDescription: 'Operation status',
  })
  .input(
    z.object({
      documentId: z.coerce.bigint().pipe(z.int64()),
      fromFileId: z.number().exactOptional(),
      fromManualTranslationFileId: z.number().exactOptional(),
      toManualTranslationFileId: z.number().exactOptional(),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsDocumentIdUseAsRegular = os
  .route({
    method: 'POST',
    path: '/documents/{documentId}/use_as_regular',
    tags: ['Document'],
    summary: 'Use the translation of the given manual document as a regular file.',
    description: 'Use the translation of the given manual document as a regular file.',
    successDescription: 'Operation status',
  })
  .input(
    z.object({
      documentId: z.coerce.bigint().pipe(z.int64()),
      allowOriginalFilePreview: z.boolean().exactOptional(),
      allowReviewInManualEditor: z.boolean().exactOptional(),
      disableInvitations: z.boolean().exactOptional(),
      fromManualTranslationFileId: z.number().exactOptional(),
      hideNumbers: z.boolean().exactOptional(),
      recreate: z.boolean().exactOptional(),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
