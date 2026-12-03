import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateNumberOrderDocumentRequestSchema,
  NumberOrderDocumentSchema,
  PaginationMetaSchema,
} from '../components'

export const getNumberOrderDocuments = os
  .route({
    method: 'GET',
    path: '/number_order_documents',
    tags: ['Number Order Documents'],
    summary: 'List number order documents',
    description: 'Gets a paginated list of number order documents.',
    successDescription: 'Successful response with a list of number order documents.',
  })
  .input(
    type({
      'filter[requirement_id]?': type('string'),
      'filter[created_at][gt]?': type('string'),
      'filter[created_at][lt]?': type('string'),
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
    }),
  )
  .output(type({ 'data?': type(NumberOrderDocumentSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNumberOrderDocuments = os
  .route({
    method: 'POST',
    path: '/number_order_documents',
    tags: ['Number Order Documents'],
    summary: 'Create a number order document',
    description: 'Upload a phone number order document.',
    successDescription: 'Successful response with details about a number order document.',
  })
  .input(CreateNumberOrderDocumentRequestSchema)
  .output(type({ 'data?': NumberOrderDocumentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumberOrderDocumentsNumberOrderDocumentId = os
  .route({
    method: 'GET',
    path: '/number_order_documents/{number_order_document_id}',
    tags: ['Number Order Documents'],
    summary: 'Retrieve a number order document',
    description: 'Gets a single number order document.',
    successDescription: 'Successful response with details about a number order document.',
  })
  .input(type({ number_order_document_id: type('string') }))
  .output(type({ 'data?': NumberOrderDocumentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNumberOrderDocumentsNumberOrderDocumentId = os
  .route({
    method: 'PATCH',
    path: '/number_order_documents/{number_order_document_id}',
    tags: ['Number Order Documents'],
    summary: 'Update a number order document',
    description: 'Updates a number order document.',
    successDescription: 'Successful response with details about a number order document.',
  })
  .input(
    type({
      number_order_document_id: type('string'),
      'created_at?': type('string').describe(
        'An ISO 8901 datetime string denoting when the number order document was uploaded.',
      ),
      'customer_reference?': type('string').describe(
        'A customer reference string for customer look ups.',
      ),
      'file_id?': type('string').describe(
        'The id of the file to associate as a number order document.',
      ),
      'id?': type('string.uuid'),
      'record_type?': type('string'),
      'requirement_type?': type("'address_proof' | 'identification' | 'reg_form'"),
      'requirements_id?': type('string').describe('Unique id for a requirement.'),
    }),
  )
  .output(type({ 'data?': NumberOrderDocumentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
