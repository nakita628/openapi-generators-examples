import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_customer_id?': type('string'),
      'issuing_date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'issuing_date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'search_term?': type('string'),
      'currency?': type('string'),
      'reason?': type(
        "'product_unsatisfactory' | 'order_change' | 'order_cancellation' | 'fraudulent_charge' | 'duplicated_charge' | 'other'",
      ),
      'credit_status?': type("'available' | 'consumed' | 'voided'"),
      'refund_status?': type("'pending' | 'succeeded' | 'failed'"),
      'invoice_number?': type('string'),
      'purchase_order_number?': type('string'),
      'amount_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'types[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'credit' | 'refund' | 'offset'").array(),
      ),
      'self_billed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ lago_id: type('string.uuid') }))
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
    type({
      lago_id: type('string.uuid'),
      credit_note: type({
        'refund_status?': type("'pending' | 'succeeded' | 'failed'").describe(
          'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
        ),
        'metadata?': MetadataInputSchema.describe(
          'Metadata to merge with the metadata already stored on the credit note. Keys that are not in the request are kept, new keys are added and existing keys are updated. To replace every key at once, use the credit note metadata endpoint.',
        ),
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
  .input(type({ lago_id: type('string.uuid') }))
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
  .input(type({ lago_id: type('string.uuid') }))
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
  .input(type({ lago_id: type('string.uuid') }))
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
  .input(type({ lago_id: type('string.uuid'), 'metadata?': MetadataInputSchema }))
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
  .input(type({ lago_id: type('string.uuid') }))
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
  .input(type({ lago_id: type('string.uuid'), 'metadata?': MetadataInputSchema }))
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
  .input(type({ lago_id: type('string.uuid'), key: type('string') }))
  .output(CreditNoteMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
