import { os } from '@orpc/server'
import * as z from 'zod'

export const getDocuments = os
  .route({
    method: 'GET',
    path: '/documents',
    tags: ['Documents'],
    summary: 'Get Documents',
    description:
      'The get documents service allows customers to search or retrieve metadata related to documents. <br>The API returns the document as per the input parameters passed. If no date range is provided then all downloaded documents will be retrieved. Details of deleted documents or documents associated to closed providerAccount will not be returned. <br>This API is a premium service which requires subscription in advance to use.  Please contact Yodlee Client Services for more information. <br>',
  })
  .input(
    z.object({
      Keyword: z.string().exactOptional(),
      accountId: z.string().exactOptional(),
      docType: z.string().exactOptional(),
      fromDate: z.string().exactOptional(),
      toDate: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentId = os
  .route({
    method: 'GET',
    path: '/documents/{documentId}',
    tags: ['Documents'],
    summary: 'Download a Document',
    description:
      'The get document details service allows consumers to download a document. The document is provided in base64.<br>This API is a premium service which requires subscription in advance to use.  Please contact Yodlee Client Services for more information. <br>',
  })
  .input(z.object({ documentId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/documents/{documentId}',
    tags: ['Documents'],
    summary: 'Delete Document',
    description:
      'The delete document service allows the consumer to delete a document. The deleted document will not be returned in the get documents API. The HTTP response code is 204 (success without content).<br>Documents can be deleted only if the document related dataset attributes are subscribed.<br>',
    successStatus: 204,
  })
  .input(z.object({ documentId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
