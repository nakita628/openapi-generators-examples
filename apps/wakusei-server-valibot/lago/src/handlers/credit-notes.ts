import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      external_customer_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })),
      ),
      issuing_date_from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2022-07-08'] }),
        ),
      ),
      issuing_date_to: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2022-08-09'] }),
        ),
      ),
      search_term: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Jane'] }))),
      currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['EUR'] }))),
      reason: v.optional(
        v.picklist([
          'product_unsatisfactory',
          'order_change',
          'order_cancellation',
          'fraudulent_charge',
          'duplicated_charge',
          'other',
        ]),
      ),
      credit_status: v.optional(v.picklist(['available', 'consumed', 'voided'])),
      refund_status: v.optional(v.picklist(['pending', 'succeeded', 'failed'])),
      invoice_number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['INV-001-002'] }))),
      purchase_order_number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PO-123'] }))),
      amount_from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [9000] }),
        ),
      ),
      amount_to: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [100000] }),
        ),
      ),
      'types[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['credit', 'refund', 'offset'])),
          ),
          v.metadata({ examples: [['credit', 'refund']] }),
        ),
      ),
      self_billed: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      'billing_entity_codes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
        ),
      ),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      credit_note: v.partial(
        v.object({
          refund_status: v.pipe(
            v.picklist(['pending', 'succeeded', 'failed']),
            v.description(
              'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
            ),
            v.metadata({ examples: ['succeeded'] }),
          ),
          metadata: v.pipe(
            MetadataInputSchema,
            v.description(
              'Metadata to merge with the metadata already stored on the credit note. Keys that are not in the request are kept, new keys are added and existing keys are updated. To replace every key at once, use the credit note metadata endpoint.',
            ),
          ),
        }),
      ),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1f615414-ceb0-11f0-94bf-0f2d5b311aba'] }),
      ),
      metadata: v.optional(MetadataInputSchema),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      metadata: v.optional(MetadataInputSchema),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      key: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
    }),
  )
  .output(CreditNoteMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
