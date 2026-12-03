import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateDocServiceDocumentRequestSchema,
  DocServiceDocumentSchema,
  PaginationMetaSchema,
} from '../components'

export const getDocuments = os
  .route({
    method: 'GET',
    path: '/documents',
    tags: ['Documents'],
    summary: 'List all documents',
    description: 'List all documents ordered by created_at descending.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(DocServiceDocumentSchema), meta: PaginationMetaSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocuments = os
  .route({
    method: 'POST',
    path: '/documents',
    tags: ['Documents'],
    summary: 'Upload a document',
    description:
      'Upload a document.<br /><br />Uploaded files must be linked to a service within 30 minutes or they will be automatically deleted.',
    successDescription: 'Successful response',
  })
  .input(CreateDocServiceDocumentRequestSchema)
  .output(v.partial(v.object({ data: DocServiceDocumentSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsId = os
  .route({
    method: 'GET',
    path: '/documents/{id}',
    tags: ['Documents'],
    summary: 'Retrieve a document',
    description: 'Retrieve a document.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: DocServiceDocumentSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsId = os
  .route({
    method: 'DELETE',
    path: '/documents/{id}',
    tags: ['Documents'],
    summary: 'Delete a document',
    description:
      "Delete a document.<br /><br />A document can only be deleted if it's not linked to a service. If it is linked to a service, it must be unlinked prior to deleting.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: DocServiceDocumentSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDocumentsId = os
  .route({
    method: 'PATCH',
    path: '/documents/{id}',
    tags: ['Documents'],
    summary: 'Update a document',
    description: 'Update a document.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: DocServiceDocumentSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsIdDownload = os
  .route({
    method: 'GET',
    path: '/documents/{id}/download',
    tags: ['Documents'],
    summary: 'Download a document',
    description: 'Download a document.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
