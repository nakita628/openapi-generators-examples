import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateNumberOrderDocumentRequestSchema,
  NumberOrderDocumentSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const numberOrderDocumentsRouter = t.router({
  getNumberOrderDocuments: t.procedure
    .input(
      z.object({
        'filter[requirement_id]': z.string().exactOptional(),
        'filter[created_at][gt]': z.string().exactOptional(),
        'filter[created_at][lt]': z.string().exactOptional(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NumberOrderDocumentSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberOrderDocuments: t.procedure
    .input(CreateNumberOrderDocumentRequestSchema)
    .output(z.object({ data: NumberOrderDocumentSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberOrderDocumentsNumberOrderDocumentId: t.procedure
    .input(z.object({ number_order_document_id: z.string() }))
    .output(z.object({ data: NumberOrderDocumentSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNumberOrderDocumentsNumberOrderDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
