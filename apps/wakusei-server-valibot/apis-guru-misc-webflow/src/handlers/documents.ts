import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DocumentSchema,
  DocumentsSchema,
  GroundTruthListSchema,
  PostDocumentsSchema,
} from '../components'

export const getDocuments = os
  .route({ method: 'GET', path: '/documents', successDescription: '200 response' })
  .input(
    v.object({
      datasetId: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      order: v.optional(v.string()),
      documentId: v.optional(v.string()),
      consentId: v.optional(v.string()),
      maxResults: v.optional(v.string()),
      sortBy: v.optional(v.string()),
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
    v.object({
      consentId: v.optional(v.string()),
      datasetId: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(v.string()),
    }),
  )
  .output(DocumentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentId = os
  .route({ method: 'GET', path: '/documents/{documentId}', successDescription: '200 response' })
  .input(v.object({ documentId: v.string() }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsDocumentId = os
  .route({ method: 'DELETE', path: '/documents/{documentId}', successDescription: '200 response' })
  .input(v.object({ documentId: v.string() }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDocumentsDocumentId = os
  .route({ method: 'PATCH', path: '/documents/{documentId}', successDescription: '200 response' })
  .input(
    v.object({
      documentId: v.string(),
      datasetId: v.optional(v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/))),
      description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      groundTruth: v.optional(
        v.nullable(
          v.array(
            v.strictObject({
              label: v.pipe(
                v.string(),
                v.regex(/^[0-9A-Za-z-_]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(36),
              ),
              value: v.union([
                v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
                v.nullable(v.boolean()),
                v.nullable(v.number()),
                v.nullable(GroundTruthListSchema),
              ]),
            }),
          ),
        ),
      ),
      metadata: v.optional(v.object({})),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      retentionInDays: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
