import { Schema } from 'effect'

export const CCFErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ description: 'Response error message' }),
      ),
    }),
  ),
})

export type CCFErrorSchema = Schema.Schema.Type<typeof CCFErrorSchema>

export const CoseSchema = Schema.instanceOf(File)

export type CoseSchema = Schema.Schema.Type<typeof CoseSchema>

export const TransactionIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+$/))

export type TransactionIdSchema = Schema.Schema.Type<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Schema.Array(TransactionIdSchema)

export type TransactionIdArraySchema = Schema.Schema.Type<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Schema.Struct({
  transaction_id: TransactionIdSchema,
  view_history: Schema.optionalKey(TransactionIdArraySchema),
})

export type GetCommitOutSchema = Schema.Schema.Type<typeof GetCommitOutSchema>

export const TxStatusSchema = Schema.Literals(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatusSchema = Schema.Schema.Type<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Schema.Struct({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOutSchema = Schema.Schema.Type<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = Schema.Literals(['CLASSICAL', 'PQ'])

export type IdentityTypeSchema = Schema.Schema.Type<typeof IdentityTypeSchema>

export const Base64stringSchema = Schema.String.check(Schema.isBase64())

export type Base64stringSchema = Schema.Schema.Type<typeof Base64stringSchema>

export const Base64stringArraySchema = Schema.Array(Base64stringSchema)

export type Base64stringArraySchema = Schema.Schema.Type<typeof Base64stringArraySchema>

export const LoggingGetCoseEndorsementsOutSchema = Schema.Struct({
  endorsements: Schema.Union([Base64stringArraySchema, Schema.NullOr(Schema.Null)]),
})

export type LoggingGetCoseEndorsementsOutSchema = Schema.Schema.Type<
  typeof LoggingGetCoseEndorsementsOutSchema
>

export const LoggingGetCoseSignatureOutSchema = Schema.Struct({
  cose_signature: Base64stringSchema,
})

export type LoggingGetCoseSignatureOutSchema = Schema.Schema.Type<
  typeof LoggingGetCoseSignatureOutSchema
>

export const Uint64Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(18446744073709552000),
)

export type Uint64Schema = Schema.Schema.Type<typeof Uint64Schema>

export const StringSchema = Schema.String

export type StringSchema = Schema.Schema.Type<typeof StringSchema>

export const LoggingGetHistoricalRangeEntrySchema = Schema.Struct({
  id: Uint64Schema,
  msg: StringSchema,
  seqno: Uint64Schema,
})

export type LoggingGetHistoricalRangeEntrySchema = Schema.Schema.Type<
  typeof LoggingGetHistoricalRangeEntrySchema
>

export const LoggingGetHistoricalRangeEntryArraySchema = Schema.Array(
  LoggingGetHistoricalRangeEntrySchema,
)

export type LoggingGetHistoricalRangeEntryArraySchema = Schema.Schema.Type<
  typeof LoggingGetHistoricalRangeEntryArraySchema
>

export const LoggingGetHistoricalRangeOutSchema = Schema.Struct({
  '@nextLink': Schema.optionalKey(StringSchema),
  entries: LoggingGetHistoricalRangeEntryArraySchema,
})

export type LoggingGetHistoricalRangeOutSchema = Schema.Schema.Type<
  typeof LoggingGetHistoricalRangeOutSchema
>

export const JsonSchema = Schema.Unknown

export type JsonSchema = Schema.Schema.Type<typeof JsonSchema>

export const LoggingGetReceiptOutSchema = Schema.Struct({ msg: StringSchema, receipt: JsonSchema })

export type LoggingGetReceiptOutSchema = Schema.Schema.Type<typeof LoggingGetReceiptOutSchema>

export const LoggingGetOutSchema = Schema.Struct({ msg: StringSchema })

export type LoggingGetOutSchema = Schema.Schema.Type<typeof LoggingGetOutSchema>

export const BooleanSchema = Schema.Boolean

export type BooleanSchema = Schema.Schema.Type<typeof BooleanSchema>

export const LoggingPutOutSchema = Schema.Struct({ success: BooleanSchema, tx_id: StringSchema })

export type LoggingPutOutSchema = Schema.Schema.Type<typeof LoggingPutOutSchema>

export const LoggingRecordInSchema = Schema.Struct({
  id: Uint64Schema,
  msg: StringSchema,
  record_claim: Schema.optionalKey(BooleanSchema),
})

export type LoggingRecordInSchema = Schema.Schema.Type<typeof LoggingRecordInSchema>
