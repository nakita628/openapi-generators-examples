import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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

const t = initTRPC.create()

export const creditNotesRouter = t.router({
  getCreditNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          external_customer_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          issuing_date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-07-08'] }),
          ),
          issuing_date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-09'] }),
          ),
          search_term: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane'] })),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          reason: Schema.optionalKey(
            Schema.Literals([
              'product_unsatisfactory',
              'order_change',
              'order_cancellation',
              'fraudulent_charge',
              'duplicated_charge',
              'other',
            ]),
          ),
          credit_status: Schema.optionalKey(Schema.Literals(['available', 'consumed', 'voided'])),
          refund_status: Schema.optionalKey(Schema.Literals(['pending', 'succeeded', 'failed'])),
          invoice_number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['INV-001-002'] }),
          ),
          purchase_order_number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PO-123'] }),
          ),
          amount_from: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [9000] }),
          ),
          amount_to: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100000] }),
          ),
          'types[]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['credit', 'refund', 'offset'])).annotate({
              jsonSchemaExamples: [['credit', 'refund']],
            }),
          ),
          self_billed: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          'billing_entity_codes[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditNotesPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotes: t.procedure
    .input(Schema.toStandardSchemaV1(CreditNoteCreateInputSchema))
    .output(Schema.toStandardSchemaV1(CreditNoteExtendedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesLagoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditNoteExtendedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCreditNotesLagoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          credit_note: Schema.Struct({
            refund_status: Schema.optionalKey(
              Schema.Literals(['pending', 'succeeded', 'failed']).annotate({
                description:
                  'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
                jsonSchemaExamples: ['succeeded'],
              }),
            ),
            metadata: Schema.optionalKey(
              MetadataInputSchema.annotate({
                description:
                  'Metadata to merge with the metadata already stored on the credit note. Keys that are not in the request are kept, new keys are added and existing keys are updated. To replace every key at once, use the credit note metadata endpoint.',
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditNoteExtendedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesLagoIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditNoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesLagoIdDownloadXml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditNoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(CreditNoteEstimateInputSchema))
    .output(Schema.toStandardSchemaV1(CreditNoteEstimatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCreditNotesLagoIdVoid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditNoteExtendedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesLagoIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1f615414-ceb0-11f0-94bf-0f2d5b311aba'],
          }),
          metadata: Schema.optionalKey(MetadataInputSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditNoteMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCreditNotesLagoIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditNoteMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCreditNotesLagoIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          metadata: Schema.optionalKey(MetadataInputSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditNoteMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCreditNotesLagoIdMetadataKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          key: Schema.String.annotate({ jsonSchemaExamples: ['external_id'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditNoteMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
