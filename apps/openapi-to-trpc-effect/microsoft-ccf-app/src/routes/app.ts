import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BooleanSchema,
  GetCommitOutSchema,
  GetTxStatusOutSchema,
  IdentityTypeSchema,
  JsonSchema,
  LoggingGetCoseEndorsementsOutSchema,
  LoggingGetCoseSignatureOutSchema,
  LoggingGetHistoricalRangeOutSchema,
  LoggingGetOutSchema,
  LoggingGetReceiptOutSchema,
  LoggingPutOutSchema,
  LoggingRecordInSchema,
  StringSchema,
  TransactionIdSchema,
  Uint64Schema,
} from '../components'

const t = initTRPC.create()

export const appRouter = t.router({
  getAppApi: t.procedure.output(Schema.toStandardSchemaV1(JsonSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppCommit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_history: Schema.optionalKey(BooleanSchema),
          view_history_since: Schema.optionalKey(Uint64Schema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCommitOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCoseSignaturesConfig: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppCustomAuth: t.procedure.output(Schema.toStandardSchemaV1(JsonSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogBlockingPrivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(LoggingGetOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogBlockingPrivate: t.procedure
    .input(Schema.toStandardSchemaV1(LoggingRecordInSchema))
    .output(Schema.toStandardSchemaV1(BooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogBlockingPrivateReceipt: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppLogCoseSignedContent: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPrivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(LoggingGetOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivate: t.procedure
    .input(Schema.toStandardSchemaV1(LoggingRecordInSchema))
    .output(Schema.toStandardSchemaV1(BooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppLogPrivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(BooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivateAdminOnly: t.procedure
    .input(Schema.toStandardSchemaV1(LoggingRecordInSchema))
    .output(Schema.toStandardSchemaV1(BooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppLogPrivateAll: t.procedure
    .output(Schema.toStandardSchemaV1(BooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivateAnonymous: t.procedure
    .input(Schema.toStandardSchemaV1(LoggingRecordInSchema))
    .output(Schema.toStandardSchemaV1(BooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivateAnonymousV2: t.procedure
    .input(Schema.toStandardSchemaV1(LoggingRecordInSchema))
    .output(Schema.toStandardSchemaV1(LoggingPutOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateBackup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(LoggingGetOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateCommitted: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(LoggingGetOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateCount: t.procedure.output(Schema.toStandardSchemaV1(Uint64Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPrivateHistorical: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(LoggingGetOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateHistoricalHandle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ handle: Uint64Schema, seqno: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(JsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateHistoricalSparse: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seqnos: StringSchema, id: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(LoggingGetHistoricalRangeOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateHistoricalReceipt: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(LoggingGetReceiptOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivateInstallCommittedIndex: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppLogPrivateOptionalCommit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wait_for_commit: Schema.optionalKey(BooleanSchema),
          id: Uint64Schema,
          msg: StringSchema,
          record_claim: Schema.optionalKey(BooleanSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivatePrefixCert: t.procedure
    .input(Schema.toStandardSchemaV1(LoggingRecordInSchema))
    .output(Schema.toStandardSchemaV1(BooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivateRawTextId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivateUninstallCommittedIndex: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPublic: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(LoggingGetOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPublic: t.procedure
    .input(Schema.toStandardSchemaV1(LoggingRecordInSchema))
    .output(Schema.toStandardSchemaV1(BooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppLogPublic: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(BooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppLogPublicAll: t.procedure
    .output(Schema.toStandardSchemaV1(BooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicBackup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(LoggingGetOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicCoseEndorsements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ identity_type: Schema.optionalKey(IdentityTypeSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoggingGetCoseEndorsementsOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicCoseReceipt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ identity_type: Schema.optionalKey(IdentityTypeSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicCoseSignature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ identity_type: Schema.optionalKey(IdentityTypeSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoggingGetCoseSignatureOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicCount: t.procedure.output(Schema.toStandardSchemaV1(Uint64Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPublicHistoricalRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_seqno: Schema.optionalKey(Uint64Schema),
          to_seqno: Schema.optionalKey(Uint64Schema),
          id: Uint64Schema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoggingGetHistoricalRangeOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicHistoricalReceipt: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Uint64Schema })))
    .output(Schema.toStandardSchemaV1(LoggingGetReceiptOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicTrustedKeys: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPublicVerifyCoseReceipt: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogRequestQuery: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppLogSignedStatement: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogTransparentStatement: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppMultiAuth: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppReceipt: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: TransactionIdSchema })))
    .output(Schema.toStandardSchemaV1(JsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppReceiptCose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: TransactionIdSchema,
          identity_type: Schema.optionalKey(IdentityTypeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppTx: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: TransactionIdSchema })))
    .output(Schema.toStandardSchemaV1(GetTxStatusOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
