import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      guid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.string(),
      syntax: v.optional(v.picklist(['json', 'original']), 'json'),
    }),
  )
  .output(ReceivedDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
