import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': type('string'),
      'type_filter?': type(
        "'ALL' | 'TEXT_DOCUMENTS' | 'PRESENTATIONS' | 'SPREADSHEETS' | 'PDFS' | 'IMAGES' | 'SUBTITLES' | 'DESIGNS' | 'LOCALIZATION' | 'WEB' | 'STYLE_GUIDES' | 'GLOSSARIES'",
      ),
      'language_code?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'order_by?': type("'id' | 'updated_at' | 'created_at' | 'name'"),
      'order_type?': ListOrderTypeSchema,
      'with[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'preview' | 'editors'").array(),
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
  .output(type(DocumentSubjectsSchema).array())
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
  .input(type({ documentId: type('string') }))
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
    type({
      documentId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'with[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'preview' | 'editors'").array(),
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
    type({
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fromFileId?': type('number'),
      'fromManualTranslationFileId?': type('number'),
      'toManualTranslationFileId?': type('number'),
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
    type({
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'allowOriginalFilePreview?': type('boolean'),
      'allowReviewInManualEditor?': type('boolean'),
      'disableInvitations?': type('boolean'),
      'fromManualTranslationFileId?': type('number'),
      'hideNumbers?': type('boolean'),
      'recreate?': type('boolean'),
    }),
  )
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
