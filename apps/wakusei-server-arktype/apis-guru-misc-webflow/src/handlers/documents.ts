import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DocumentSchema,
  DocumentsSchema,
  GroundTruthListSchema,
  PostDocumentsSchema,
} from '../components'

export const getDocuments = os
  .route({ method: 'GET', path: '/documents', successDescription: '200 response' })
  .input(
    type({
      'datasetId?': type('string'),
      'nextToken?': type('string'),
      'order?': type('string'),
      'documentId?': type('string'),
      'consentId?': type('string'),
      'maxResults?': type('string'),
      'sortBy?': type('string'),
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
    type({
      'consentId?': type('string'),
      'datasetId?': type('string'),
      'nextToken?': type('string'),
      'maxResults?': type('string'),
    }),
  )
  .output(DocumentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentId = os
  .route({ method: 'GET', path: '/documents/{documentId}', successDescription: '200 response' })
  .input(type({ documentId: type('string') }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsDocumentId = os
  .route({ method: 'DELETE', path: '/documents/{documentId}', successDescription: '200 response' })
  .input(type({ documentId: type('string') }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDocumentsDocumentId = os
  .route({ method: 'PATCH', path: '/documents/{documentId}', successDescription: '200 response' })
  .input(
    type({
      documentId: type('string'),
      'datasetId?': type('string').and(/^las:dataset:[a-f0-9]{32}$/),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'groundTruth?': type(
        type(
          type({
            label: type('string')
              .and(/^[0-9A-Za-z-_]+$/)
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
            value: type(
              type(
                type(
                  type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                      ),
                  ).or('null'),
                ).or('boolean | null'),
              ).or('number | null'),
            ).or(type(GroundTruthListSchema).or('null')),
            '+': 'reject',
          }),
        ).array(),
      ).or('null'),
      'metadata?': type({}),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'retentionInDays?': type('number.integer >= 1'),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
