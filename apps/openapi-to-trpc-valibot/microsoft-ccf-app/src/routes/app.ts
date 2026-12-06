import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getAppApi: t.procedure.output(JsonSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppCommit: t.procedure
    .input(v.partial(v.object({ view_history: BooleanSchema, view_history_since: Uint64Schema })))
    .output(GetCommitOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCoseSignaturesConfig: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppCustomAuth: t.procedure.output(JsonSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogBlockingPrivate: t.procedure
    .input(v.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogBlockingPrivate: t.procedure
    .input(LoggingRecordInSchema)
    .output(BooleanSchema)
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
    .input(v.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivate: t.procedure
    .input(LoggingRecordInSchema)
    .output(BooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppLogPrivate: t.procedure
    .input(v.object({ id: Uint64Schema }))
    .output(BooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivateAdminOnly: t.procedure
    .input(LoggingRecordInSchema)
    .output(BooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppLogPrivateAll: t.procedure.output(BooleanSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppLogPrivateAnonymous: t.procedure
    .input(LoggingRecordInSchema)
    .output(BooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivateAnonymousV2: t.procedure
    .input(LoggingRecordInSchema)
    .output(LoggingPutOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateBackup: t.procedure
    .input(v.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateCommitted: t.procedure
    .input(v.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateCount: t.procedure.output(Uint64Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPrivateHistorical: t.procedure
    .input(v.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateHistoricalHandle: t.procedure
    .input(v.object({ handle: Uint64Schema, seqno: Uint64Schema }))
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateHistoricalSparse: t.procedure
    .input(v.object({ seqnos: StringSchema, id: Uint64Schema }))
    .output(LoggingGetHistoricalRangeOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateHistoricalReceipt: t.procedure
    .input(v.object({ id: Uint64Schema }))
    .output(LoggingGetReceiptOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivateInstallCommittedIndex: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppLogPrivateOptionalCommit: t.procedure
    .input(
      v.object({
        wait_for_commit: v.optional(BooleanSchema),
        id: Uint64Schema,
        msg: StringSchema,
        record_claim: v.optional(BooleanSchema),
      }),
    )
    .output(BooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivatePrefixCert: t.procedure
    .input(LoggingRecordInSchema)
    .output(BooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivateRawTextId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppLogPrivateUninstallCommittedIndex: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPublic: t.procedure
    .input(v.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPublic: t.procedure
    .input(LoggingRecordInSchema)
    .output(BooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppLogPublic: t.procedure
    .input(v.object({ id: Uint64Schema }))
    .output(BooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppLogPublicAll: t.procedure.output(BooleanSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPublicBackup: t.procedure
    .input(v.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicCoseEndorsements: t.procedure
    .input(v.partial(v.object({ identity_type: IdentityTypeSchema })))
    .output(LoggingGetCoseEndorsementsOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicCoseReceipt: t.procedure
    .input(v.partial(v.object({ identity_type: IdentityTypeSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicCoseSignature: t.procedure
    .input(v.partial(v.object({ identity_type: IdentityTypeSchema })))
    .output(LoggingGetCoseSignatureOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicCount: t.procedure.output(Uint64Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPublicHistoricalRange: t.procedure
    .input(
      v.object({
        from_seqno: v.optional(Uint64Schema),
        to_seqno: v.optional(Uint64Schema),
        id: Uint64Schema,
      }),
    )
    .output(LoggingGetHistoricalRangeOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicHistoricalReceipt: t.procedure
    .input(v.object({ id: Uint64Schema }))
    .output(LoggingGetReceiptOutSchema)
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
    .input(v.object({ transaction_id: TransactionIdSchema }))
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppReceiptCose: t.procedure
    .input(
      v.object({
        transaction_id: TransactionIdSchema,
        identity_type: v.optional(IdentityTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppTx: t.procedure
    .input(v.object({ transaction_id: TransactionIdSchema }))
    .output(GetTxStatusOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
