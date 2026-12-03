import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(DocServiceDocumentSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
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
  .output(z.object({ data: DocServiceDocumentSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: DocServiceDocumentSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: DocServiceDocumentSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: DocServiceDocumentSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
