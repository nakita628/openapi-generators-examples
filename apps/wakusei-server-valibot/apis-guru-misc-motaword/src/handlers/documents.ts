import { os } from '@orpc/server'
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
    v.object({
      recent: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      type_filter: v.optional(
        v.optional(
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
      ),
      language_code: v.optional(v.string()),
      page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
      per_page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
      ),
      order_by: v.optional(
        v.optional(v.picklist(['id', 'updated_at', 'created_at', 'name']), 'updated_at'),
      ),
      order_type: v.optional(v.optional(ListOrderTypeSchema, 'desc')),
      'with[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['preview', 'editors'])),
        ),
      ),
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
  .output(v.array(DocumentSubjectsSchema))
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
  .input(v.object({ documentId: v.string() }))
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
    v.object({
      documentId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
  .input(
    v.object({
      documentId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      documentId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      per_page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
      'with[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['preview', 'editors'])),
        ),
      ),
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
    v.object({
      documentId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      documentId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
