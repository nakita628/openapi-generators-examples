import { type } from 'arktype'

export const CCFErrorSchema = type({
  'error?': type({
    'code?': type('string').describe(
      'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
    ),
    'message?': type('string').describe('Response error message'),
  }),
})

export type CCFErrorSchema = typeof CCFErrorSchema.infer

export const CoseSchema = type('File')

export type CoseSchema = typeof CoseSchema.infer

export const TransactionIdSchema = type('string').and(/^[0-9]+\.[0-9]+$/)

export type TransactionIdSchema = typeof TransactionIdSchema.infer

export const TransactionIdArraySchema = type(TransactionIdSchema).array()

export type TransactionIdArraySchema = typeof TransactionIdArraySchema.infer

export const GetCommitOutSchema = type({
  transaction_id: TransactionIdSchema,
  'view_history?': TransactionIdArraySchema,
})

export type GetCommitOutSchema = typeof GetCommitOutSchema.infer

export const TxStatusSchema = type("'Unknown' | 'Pending' | 'Committed' | 'Invalid'")

export type TxStatusSchema = typeof TxStatusSchema.infer

export const GetTxStatusOutSchema = type({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOutSchema = typeof GetTxStatusOutSchema.infer

export const IdentityTypeSchema = type("'CLASSICAL' | 'PQ'")

export type IdentityTypeSchema = typeof IdentityTypeSchema.infer

export const Base64stringSchema = type('string.base64')

export type Base64stringSchema = typeof Base64stringSchema.infer

export const Base64stringArraySchema = type(Base64stringSchema).array()

export type Base64stringArraySchema = typeof Base64stringArraySchema.infer

export const LoggingGetCoseEndorsementsOutSchema = type({
  endorsements: type(Base64stringArraySchema).or('null | null'),
})

export type LoggingGetCoseEndorsementsOutSchema = typeof LoggingGetCoseEndorsementsOutSchema.infer

export const LoggingGetCoseSignatureOutSchema = type({ cose_signature: Base64stringSchema })

export type LoggingGetCoseSignatureOutSchema = typeof LoggingGetCoseSignatureOutSchema.infer

export const Uint64Schema = type('number.integer >= 0 & number.integer <= 18446744073709552000')

export type Uint64Schema = typeof Uint64Schema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const LoggingGetHistoricalRangeEntrySchema = type({
  id: Uint64Schema,
  msg: StringSchema,
  seqno: Uint64Schema,
})

export type LoggingGetHistoricalRangeEntrySchema = typeof LoggingGetHistoricalRangeEntrySchema.infer

export const LoggingGetHistoricalRangeEntryArraySchema = type(
  LoggingGetHistoricalRangeEntrySchema,
).array()

export type LoggingGetHistoricalRangeEntryArraySchema =
  typeof LoggingGetHistoricalRangeEntryArraySchema.infer

export const LoggingGetHistoricalRangeOutSchema = type({
  '@nextLink?': StringSchema,
  entries: LoggingGetHistoricalRangeEntryArraySchema,
})

export type LoggingGetHistoricalRangeOutSchema = typeof LoggingGetHistoricalRangeOutSchema.infer

export const JsonSchema = type('unknown')

export type JsonSchema = typeof JsonSchema.infer

export const LoggingGetReceiptOutSchema = type({ msg: StringSchema, receipt: JsonSchema })

export type LoggingGetReceiptOutSchema = typeof LoggingGetReceiptOutSchema.infer

export const LoggingGetOutSchema = type({ msg: StringSchema })

export type LoggingGetOutSchema = typeof LoggingGetOutSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const LoggingPutOutSchema = type({ success: BooleanSchema, tx_id: StringSchema })

export type LoggingPutOutSchema = typeof LoggingPutOutSchema.infer

export const LoggingRecordInSchema = type({
  id: Uint64Schema,
  msg: StringSchema,
  'record_claim?': BooleanSchema,
})

export type LoggingRecordInSchema = typeof LoggingRecordInSchema.infer
