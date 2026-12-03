import { os } from '@orpc/server'
import {
  DocumentFieldDetectionRequestSchema,
  DocumentFieldDetectionResponseSchema,
} from '../components'

export const postDocumentDetectFields = os
  .route({
    method: 'POST',
    path: '/document/detect_fields',
    tags: ['Document'],
    summary: 'Detect Document Fields',
    description:
      'Detects form fields in a PDF document using either PDF form annotations or Dropbox Sign text tags.',
    successDescription: 'successful operation',
  })
  .input(DocumentFieldDetectionRequestSchema)
  .output(DocumentFieldDetectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
