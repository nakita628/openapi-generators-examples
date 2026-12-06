import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(
      z.object({
        view_history: BooleanSchema.exactOptional(),
        view_history_since: Uint64Schema.exactOptional(),
      }),
    )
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
    .input(z.object({ id: Uint64Schema }))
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
    .input(z.object({ id: Uint64Schema }))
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
    .input(z.object({ id: Uint64Schema }))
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
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateCommitted: t.procedure
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateCount: t.procedure.output(Uint64Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPrivateHistorical: t.procedure
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateHistoricalHandle: t.procedure
    .input(z.object({ handle: Uint64Schema, seqno: Uint64Schema }))
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateHistoricalSparse: t.procedure
    .input(z.object({ seqnos: StringSchema, id: Uint64Schema }))
    .output(LoggingGetHistoricalRangeOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPrivateHistoricalReceipt: t.procedure
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetReceiptOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppLogPrivateInstallCommittedIndex: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppLogPrivateOptionalCommit: t.procedure
    .input(
      z.object({
        wait_for_commit: BooleanSchema.exactOptional(),
        id: Uint64Schema,
        msg: StringSchema,
        record_claim: BooleanSchema.exactOptional(),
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
  postAppLogPrivateRawTextId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppLogPrivateUninstallCommittedIndex: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPublic: t.procedure
    .input(z.object({ id: Uint64Schema }))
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
    .input(z.object({ id: Uint64Schema }))
    .output(BooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppLogPublicAll: t.procedure.output(BooleanSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPublicBackup: t.procedure
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicCoseEndorsements: t.procedure
    .input(z.object({ identity_type: IdentityTypeSchema.exactOptional() }))
    .output(LoggingGetCoseEndorsementsOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicCoseReceipt: t.procedure
    .input(z.object({ identity_type: IdentityTypeSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicCoseSignature: t.procedure
    .input(z.object({ identity_type: IdentityTypeSchema.exactOptional() }))
    .output(LoggingGetCoseSignatureOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicCount: t.procedure.output(Uint64Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppLogPublicHistoricalRange: t.procedure
    .input(
      z.object({
        from_seqno: Uint64Schema.exactOptional(),
        to_seqno: Uint64Schema.exactOptional(),
        id: Uint64Schema,
      }),
    )
    .output(LoggingGetHistoricalRangeOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppLogPublicHistoricalReceipt: t.procedure
    .input(z.object({ id: Uint64Schema }))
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
    .input(z.object({ transaction_id: TransactionIdSchema }))
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppReceiptCose: t.procedure
    .input(
      z.object({
        transaction_id: TransactionIdSchema,
        identity_type: IdentityTypeSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppTx: t.procedure
    .input(z.object({ transaction_id: TransactionIdSchema }))
    .output(GetTxStatusOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
