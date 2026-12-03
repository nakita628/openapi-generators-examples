import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filter[requirement_id]': v.optional(v.string()),
      'filter[created_at][gt]': v.optional(v.string()),
      'filter[created_at][lt]': v.optional(v.string()),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(NumberOrderDocumentSchema), meta: PaginationMetaSchema })),
  )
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
  .output(v.partial(v.object({ data: NumberOrderDocumentSchema })))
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
  .input(v.object({ number_order_document_id: v.string() }))
  .output(v.partial(v.object({ data: NumberOrderDocumentSchema })))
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
    v.object({
      number_order_document_id: v.string(),
      created_at: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An ISO 8901 datetime string denoting when the number order document was uploaded.',
          ),
          v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
        ),
      ),
      customer_reference: v.optional(
        v.pipe(
          v.string(),
          v.description('A customer reference string for customer look ups.'),
          v.metadata({ examples: ['MY REF 001'] }),
        ),
      ),
      file_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the file to associate as a number order document.'),
          v.metadata({ examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'] }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'], readOnly: true }),
        ),
      ),
      record_type: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['number_order_document'], readOnly: true })),
      ),
      requirement_type: v.optional(
        v.pipe(
          v.picklist(['address_proof', 'identification', 'reg_form']),
          v.metadata({ readOnly: true }),
        ),
      ),
      requirements_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique id for a requirement.'),
          v.metadata({ examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: NumberOrderDocumentSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
