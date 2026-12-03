import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreditNoteCreateInputSchema,
  CreditNoteEstimateInputSchema,
  CreditNoteEstimatedSchema,
  CreditNoteExtendedSchema,
  CreditNoteMetadataResponseSchema,
  CreditNoteSchema,
  CreditNotesPaginatedSchema,
  MetadataInputSchema,
} from '../components'

export const getCreditNotes = os
  .route({
    method: 'GET',
    path: '/credit_notes',
    tags: ['credit_notes'],
    summary: 'List all credit notes',
    description: 'This endpoint lists all existing credit notes.',
    successDescription: 'Credit notes',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      external_customer_id: z
        .string()
        .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
        .exactOptional(),
      issuing_date_from: z.iso
        .date()
        .meta({ examples: ['2022-07-08'] })
        .exactOptional(),
      issuing_date_to: z.iso
        .date()
        .meta({ examples: ['2022-08-09'] })
        .exactOptional(),
      search_term: z
        .string()
        .meta({ examples: ['Jane'] })
        .exactOptional(),
      currency: z
        .string()
        .meta({ examples: ['EUR'] })
        .exactOptional(),
      reason: z
        .enum([
          'product_unsatisfactory',
          'order_change',
          'order_cancellation',
          'fraudulent_charge',
          'duplicated_charge',
          'other',
        ])
        .exactOptional(),
      credit_status: z.enum(['available', 'consumed', 'voided']).exactOptional(),
      refund_status: z.enum(['pending', 'succeeded', 'failed']).exactOptional(),
      invoice_number: z
        .string()
        .meta({ examples: ['INV-001-002'] })
        .exactOptional(),
      purchase_order_number: z
        .string()
        .meta({ examples: ['PO-123'] })
        .exactOptional(),
      amount_from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [9000] })
        .exactOptional(),
      amount_to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [100000] })
        .exactOptional(),
      'types[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['credit', 'refund', 'offset'])),
        )
        .meta({ examples: [['credit', 'refund']] })
        .exactOptional(),
      self_billed: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'billing_entity_codes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
        .exactOptional(),
    }),
  )
  .output(CreditNotesPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotes = os
  .route({
    method: 'POST',
    path: '/credit_notes',
    tags: ['credit_notes'],
    summary: 'Create a credit note',
    description:
      'This endpoint creates a new credit note.\nThis is a premium feature.\nA credit note cannot be issued on an invoice in a `pending` or `failed` status. In that case the endpoint returns a `405` error with the `invalid_type_or_status` code.',
    successDescription: 'Credit note created',
  })
  .input(CreditNoteCreateInputSchema)
  .output(CreditNoteExtendedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreditNotesLagoId = os
  .route({
    method: 'GET',
    path: '/credit_notes/{lago_id}',
    tags: ['credit_notes'],
    summary: 'Retrieve a credit note',
    description: 'This endpoint retrieves an existing credit note.',
    successDescription: 'Credit note',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(CreditNoteExtendedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCreditNotesLagoId = os
  .route({
    method: 'PUT',
    path: '/credit_notes/{lago_id}',
    tags: ['credit_notes'],
    summary: 'Update a credit note',
    description: 'This endpoint updates an existing credit note.',
    successDescription: 'Credit note updated',
  })
  .input(
    z.object({
      lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      credit_note: z.object({
        refund_status: z
          .enum(['pending', 'succeeded', 'failed'])
          .meta({
            description:
              'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
            examples: ['succeeded'],
          })
          .exactOptional(),
        metadata: MetadataInputSchema.meta({
          description:
            'Metadata to merge with the metadata already stored on the credit note. Keys that are not in the request are kept, new keys are added and existing keys are updated. To replace every key at once, use the credit note metadata endpoint.',
        }).exactOptional(),
      }),
    }),
  )
  .output(CreditNoteExtendedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesLagoIdDownload = os
  .route({
    method: 'POST',
    path: '/credit_notes/{lago_id}/download',
    tags: ['credit_notes'],
    summary: 'Download a credit note PDF',
    description:
      'This endpoint downloads the PDF of an existing credit note. Only `finalized` credit notes can be downloaded; any other credit note returns a `404` error.\nWhen the PDF has already been generated, the credit note object is returned and its `file_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the credit note object with its `file_url`.',
    successDescription: 'Credit note PDF',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(CreditNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesLagoIdDownloadXml = os
  .route({
    method: 'POST',
    path: '/credit_notes/{lago_id}/download_xml',
    tags: ['credit_notes'],
    summary: 'Download a credit note XML',
    description:
      'This endpoint downloads the e-invoicing XML document of an existing credit note. Only `finalized` credit notes can be downloaded; any other credit note returns a `404` error.\nWhen the XML has already been generated, the credit note object is returned and its `xml_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the credit note object with its `xml_url`.',
    successDescription: 'Credit note XML',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(CreditNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesEstimate = os
  .route({
    method: 'POST',
    path: '/credit_notes/estimate',
    tags: ['credit_notes'],
    summary: 'Estimate amounts for a new credit note',
    description:
      'This endpoint allows you to retrieve amounts for a new credit note creation.\nThis is a premium feature.\nAmounts cannot be estimated on an invoice in a `pending` or `failed` status. In that case the endpoint returns a `405` error with the `invalid_type_or_status` code.',
    successDescription: 'Credit note amounts',
  })
  .input(CreditNoteEstimateInputSchema)
  .output(CreditNoteEstimatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCreditNotesLagoIdVoid = os
  .route({
    method: 'PUT',
    path: '/credit_notes/{lago_id}/void',
    tags: ['credit_notes'],
    summary: 'Void available credit',
    description: 'This endpoint voids the available credit linked to a specific credit note.',
    successDescription: 'Credit note voided',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(CreditNoteExtendedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesLagoIdMetadata = os
  .route({
    method: 'POST',
    path: '/credit_notes/{lago_id}/metadata',
    tags: ['credit_notes'],
    summary: 'Replace credit note metadata',
    description:
      'This endpoint replaces all existing metadata on a credit note with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
    successDescription: 'Credit note metadata replaced',
  })
  .input(
    z.object({
      lago_id: z.uuid().meta({ examples: ['1f615414-ceb0-11f0-94bf-0f2d5b311aba'] }),
      metadata: MetadataInputSchema.exactOptional(),
    }),
  )
  .output(CreditNoteMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCreditNotesLagoIdMetadata = os
  .route({
    method: 'DELETE',
    path: '/credit_notes/{lago_id}/metadata',
    tags: ['credit_notes'],
    summary: 'Delete all credit note metadata',
    description: 'This endpoint removes all metadata from a credit note.',
    successDescription: 'Credit note metadata deleted',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(CreditNoteMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCreditNotesLagoIdMetadata = os
  .route({
    method: 'PATCH',
    path: '/credit_notes/{lago_id}/metadata',
    tags: ['credit_notes'],
    summary: 'Merge credit note metadata',
    description:
      'This endpoint merges the provided metadata with existing metadata on the credit note.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
    successDescription: 'Credit note metadata merged',
  })
  .input(
    z.object({
      lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      metadata: MetadataInputSchema.exactOptional(),
    }),
  )
  .output(CreditNoteMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCreditNotesLagoIdMetadataKey = os
  .route({
    method: 'DELETE',
    path: '/credit_notes/{lago_id}/metadata/{key}',
    tags: ['credit_notes'],
    summary: 'Delete a metadata key',
    description: 'This endpoint removes a single metadata key from a credit note.',
    successDescription: 'Metadata key deleted',
  })
  .input(
    z.object({
      lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      key: z.string().meta({ examples: ['external_id'] }),
    }),
  )
  .output(CreditNoteMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
