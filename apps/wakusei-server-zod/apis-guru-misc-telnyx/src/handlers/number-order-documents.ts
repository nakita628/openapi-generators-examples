import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'filter[requirement_id]': z.string().exactOptional(),
      'filter[created_at][gt]': z.string().exactOptional(),
      'filter[created_at][lt]': z.string().exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(NumberOrderDocumentSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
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
  .output(z.object({ data: NumberOrderDocumentSchema.exactOptional() }))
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
  .input(z.object({ number_order_document_id: z.string() }))
  .output(z.object({ data: NumberOrderDocumentSchema.exactOptional() }))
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
    z.object({
      number_order_document_id: z.string(),
      created_at: z
        .string()
        .meta({
          description:
            'An ISO 8901 datetime string denoting when the number order document was uploaded.',
          examples: ['2018-01-01T00:00:00.000000Z'],
          readOnly: true,
        })
        .exactOptional(),
      customer_reference: z
        .string()
        .meta({
          description: 'A customer reference string for customer look ups.',
          examples: ['MY REF 001'],
        })
        .exactOptional(),
      file_id: z
        .string()
        .meta({
          description: 'The id of the file to associate as a number order document.',
          examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'],
        })
        .exactOptional(),
      id: z
        .uuid()
        .meta({ examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'], readOnly: true })
        .exactOptional(),
      record_type: z
        .string()
        .meta({ examples: ['number_order_document'], readOnly: true })
        .exactOptional(),
      requirement_type: z
        .enum(['address_proof', 'identification', 'reg_form'])
        .meta({ readOnly: true })
        .exactOptional(),
      requirements_id: z
        .string()
        .meta({
          description: 'Unique id for a requirement.',
          examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: NumberOrderDocumentSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
