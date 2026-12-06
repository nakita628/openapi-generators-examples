import * as z from 'zod'

export const CCFErrorSchema = z.object({
  error: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
        })
        .exactOptional(),
      message: z.string().meta({ description: 'Response error message' }).exactOptional(),
    })
    .exactOptional(),
})

export type CCFErrorSchema = z.infer<typeof CCFErrorSchema>

export const CoseSchema = z.file()

export type CoseSchema = z.infer<typeof CoseSchema>

export const TransactionIdSchema = z.string().regex(/^[0-9]+\.[0-9]+$/)

export type TransactionIdSchema = z.infer<typeof TransactionIdSchema>

export const TransactionIdArraySchema = z.array(TransactionIdSchema)

export type TransactionIdArraySchema = z.infer<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = z.object({
  transaction_id: TransactionIdSchema,
  view_history: TransactionIdArraySchema.exactOptional(),
})

export type GetCommitOutSchema = z.infer<typeof GetCommitOutSchema>

export const TxStatusSchema = z.enum(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatusSchema = z.infer<typeof TxStatusSchema>

export const GetTxStatusOutSchema = z.object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOutSchema = z.infer<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = z.enum(['CLASSICAL', 'PQ'])

export type IdentityTypeSchema = z.infer<typeof IdentityTypeSchema>

export const Base64stringSchema = z.base64()

export type Base64stringSchema = z.infer<typeof Base64stringSchema>

export const Base64stringArraySchema = z.array(Base64stringSchema)

export type Base64stringArraySchema = z.infer<typeof Base64stringArraySchema>

export const LoggingGetCoseEndorsementsOutSchema = z.object({
  endorsements: z.union([Base64stringArraySchema, z.literal(null).nullable()]),
})

export type LoggingGetCoseEndorsementsOutSchema = z.infer<
  typeof LoggingGetCoseEndorsementsOutSchema
>

export const LoggingGetCoseSignatureOutSchema = z.object({ cose_signature: Base64stringSchema })

export type LoggingGetCoseSignatureOutSchema = z.infer<typeof LoggingGetCoseSignatureOutSchema>

export const Uint64Schema = z.int().min(0).max(18446744073709552000)

export type Uint64Schema = z.infer<typeof Uint64Schema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const LoggingGetHistoricalRangeEntrySchema = z.object({
  id: Uint64Schema,
  msg: StringSchema,
  seqno: Uint64Schema,
})

export type LoggingGetHistoricalRangeEntrySchema = z.infer<
  typeof LoggingGetHistoricalRangeEntrySchema
>

export const LoggingGetHistoricalRangeEntryArraySchema = z.array(
  LoggingGetHistoricalRangeEntrySchema,
)

export type LoggingGetHistoricalRangeEntryArraySchema = z.infer<
  typeof LoggingGetHistoricalRangeEntryArraySchema
>

export const LoggingGetHistoricalRangeOutSchema = z.object({
  '@nextLink': StringSchema.exactOptional(),
  entries: LoggingGetHistoricalRangeEntryArraySchema,
})

export type LoggingGetHistoricalRangeOutSchema = z.infer<typeof LoggingGetHistoricalRangeOutSchema>

export const JsonSchema = z.any()

export type JsonSchema = z.infer<typeof JsonSchema>

export const LoggingGetReceiptOutSchema = z.object({ msg: StringSchema, receipt: JsonSchema })

export type LoggingGetReceiptOutSchema = z.infer<typeof LoggingGetReceiptOutSchema>

export const LoggingGetOutSchema = z.object({ msg: StringSchema })

export type LoggingGetOutSchema = z.infer<typeof LoggingGetOutSchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const LoggingPutOutSchema = z.object({ success: BooleanSchema, tx_id: StringSchema })

export type LoggingPutOutSchema = z.infer<typeof LoggingPutOutSchema>

export const LoggingRecordInSchema = z.object({
  id: Uint64Schema,
  msg: StringSchema,
  record_claim: BooleanSchema.exactOptional(),
})

export type LoggingRecordInSchema = z.infer<typeof LoggingRecordInSchema>
