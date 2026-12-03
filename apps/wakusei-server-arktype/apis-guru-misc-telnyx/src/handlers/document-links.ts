import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocServiceDocumentLinkSchema, PaginationMetaSchema } from '../components'

export const getDocumentLinks = os
  .route({
    method: 'GET',
    path: '/document_links',
    tags: ['Documents'],
    summary: 'List all document links',
    description: 'List all documents links ordered by created_at descending.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter[document_id]?': type('string.uuid'),
      'filter[linked_record_type]?': type('string'),
      'filter[linked_resource_id]?': type('string.uuid'),
    }),
  )
  .output(
    type({ 'data?': type(DocServiceDocumentLinkSchema).array(), 'meta?': PaginationMetaSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
