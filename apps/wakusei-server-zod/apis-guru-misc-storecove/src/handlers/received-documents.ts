import { os } from '@orpc/server'
import * as z from 'zod'
import { ReceivedDocumentCreateSchema, ReceivedDocumentSchema } from '../components'

export const postReceivedDocuments = os
  .route({
    method: 'POST',
    path: '/received_documents',
    tags: ['ReceivedDocuments'],
    summary: 'Create a new received document',
    description: 'Create a new received document.',
    successDescription: 'Success',
  })
  .input(ReceivedDocumentCreateSchema)
  .output(ReceivedDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReceivedDocumentsGuidFormat = os
  .route({
    method: 'GET',
    path: '/received_documents/{guid}/{format}',
    tags: ['ReceivedDocuments'],
    summary: 'Get a new ReceivedDocument',
    description: 'EXPERIMENTAL: use only for orders. Get a new ReceivedDocument.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      guid: z.uuid(),
      format: z.string(),
      syntax: z.enum(['json', 'original']).default('json'),
    }),
  )
  .output(ReceivedDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
