import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DocumentSchema,
  DocumentsSchema,
  GroundTruthListSchema,
  PostDocumentsSchema,
} from '../components'

export const getDocuments = os
  .route({ method: 'GET', path: '/documents', successDescription: '200 response' })
  .input(
    z.object({
      datasetId: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      order: z.string().exactOptional(),
      documentId: z.string().exactOptional(),
      consentId: z.string().exactOptional(),
      maxResults: z.string().exactOptional(),
      sortBy: z.string().exactOptional(),
    }),
  )
  .output(DocumentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocuments = os
  .route({ method: 'POST', path: '/documents', successDescription: '200 response' })
  .input(PostDocumentsSchema)
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocuments = os
  .route({ method: 'DELETE', path: '/documents', successDescription: '200 response' })
  .input(
    z.object({
      consentId: z.string().exactOptional(),
      datasetId: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z.string().exactOptional(),
    }),
  )
  .output(DocumentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentId = os
  .route({ method: 'GET', path: '/documents/{documentId}', successDescription: '200 response' })
  .input(z.object({ documentId: z.string() }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsDocumentId = os
  .route({ method: 'DELETE', path: '/documents/{documentId}', successDescription: '200 response' })
  .input(z.object({ documentId: z.string() }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDocumentsDocumentId = os
  .route({ method: 'PATCH', path: '/documents/{documentId}', successDescription: '200 response' })
  .input(
    z.object({
      documentId: z.string(),
      datasetId: z
        .string()
        .regex(/^las:dataset:[a-f0-9]{32}$/)
        .exactOptional(),
      description: z.string().max(4096).nullable().exactOptional(),
      groundTruth: z
        .array(
          z.strictObject({
            label: z
              .string()
              .regex(/^[0-9A-Za-z-_]+$/)
              .min(1)
              .max(36),
            value: z.union([
              z.string().min(0).max(512).nullable(),
              z.boolean().nullable(),
              z.number().nullable(),
              GroundTruthListSchema.nullable(),
            ]),
          }),
        )
        .nullable()
        .exactOptional(),
      metadata: z.object({}).exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
      retentionInDays: z.int().min(1).exactOptional(),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
