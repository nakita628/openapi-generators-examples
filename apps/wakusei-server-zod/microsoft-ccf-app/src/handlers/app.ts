import { os } from '@orpc/server'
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

export const getAppApi = os
  .route({
    method: 'GET',
    path: '/app/api',
    summary: 'OpenAPI schema',
    successDescription: 'Default response description',
  })
  .output(JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCommit = os
  .route({
    method: 'GET',
    path: '/app/commit',
    summary: 'Current commit level',
    description: 'Latest transaction ID that has been committed on the service',
    successDescription: 'Default response description',
  })
  .input(
    z.object({
      view_history: BooleanSchema.exactOptional(),
      view_history_since: Uint64Schema.exactOptional(),
    }),
  )
  .output(GetCommitOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCoseSignaturesConfig = os
  .route({
    method: 'GET',
    path: '/app/cose_signatures_config',
    successStatus: 204,
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCustomAuth = os
  .route({
    method: 'GET',
    path: '/app/custom_auth',
    successDescription: 'Default response description',
  })
  .output(JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogBlockingPrivate = os
  .route({
    method: 'GET',
    path: '/app/log/blocking/private',
    successDescription: 'Default response description',
  })
  .input(z.object({ id: Uint64Schema }))
  .output(LoggingGetOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogBlockingPrivate = os
  .route({
    method: 'POST',
    path: '/app/log/blocking/private',
    successDescription: 'Default response description',
  })
  .input(LoggingRecordInSchema)
  .output(BooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogBlockingPrivateReceipt = os
  .route({
    method: 'POST',
    path: '/app/log/blocking/private/receipt',
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogCoseSignedContent = os
  .route({
    method: 'POST',
    path: '/app/log/cose_signed_content',
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPrivate = os
  .route({
    method: 'GET',
    path: '/app/log/private',
    successDescription: 'Default response description',
  })
  .input(z.object({ id: Uint64Schema }))
  .output(LoggingGetOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogPrivate = os
  .route({
    method: 'POST',
    path: '/app/log/private',
    successDescription: 'Default response description',
  })
  .input(LoggingRecordInSchema)
  .output(BooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppLogPrivate = os
  .route({
    method: 'DELETE',
    path: '/app/log/private',
    successDescription: 'Default response description',
  })
  .input(z.object({ id: Uint64Schema }))
  .output(BooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogPrivateAdminOnly = os
  .route({
    method: 'POST',
    path: '/app/log/private/admin_only',
    successDescription: 'Default response description',
  })
  .input(LoggingRecordInSchema)
  .output(BooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppLogPrivateAll = os
  .route({
    method: 'DELETE',
    path: '/app/log/private/all',
    successDescription: 'Default response description',
  })
  .output(BooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogPrivateAnonymous = os
  .route({
    method: 'POST',
    path: '/app/log/private/anonymous',
    successDescription: 'Default response description',
  })
  .input(LoggingRecordInSchema)
  .output(BooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogPrivateAnonymousV2 = os
  .route({
    method: 'POST',
    path: '/app/log/private/anonymous/v2',
    successDescription: 'Default response description',
  })
  .input(LoggingRecordInSchema)
  .output(LoggingPutOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPrivateBackup = os
  .route({
    method: 'GET',
    path: '/app/log/private/backup',
    successDescription: 'Default response description',
  })
  .input(z.object({ id: Uint64Schema }))
  .output(LoggingGetOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPrivateCommitted = os
  .route({
    method: 'GET',
    path: '/app/log/private/committed',
    successDescription: 'Default response description',
  })
  .input(z.object({ id: Uint64Schema }))
  .output(LoggingGetOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPrivateCount = os
  .route({
    method: 'GET',
    path: '/app/log/private/count',
    successDescription: 'Default response description',
  })
  .output(Uint64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPrivateHistorical = os
  .route({
    method: 'GET',
    path: '/app/log/private/historical',
    successDescription: 'Default response description',
  })
  .input(z.object({ id: Uint64Schema }))
  .output(LoggingGetOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPrivateHistoricalHandle = os
  .route({
    method: 'GET',
    path: '/app/log/private/historical/handle',
    successDescription: 'Default response description',
  })
  .input(z.object({ handle: Uint64Schema, seqno: Uint64Schema }))
  .output(JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPrivateHistoricalSparse = os
  .route({
    method: 'GET',
    path: '/app/log/private/historical/sparse',
    successDescription: 'Default response description',
  })
  .input(z.object({ seqnos: StringSchema, id: Uint64Schema }))
  .output(LoggingGetHistoricalRangeOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPrivateHistoricalReceipt = os
  .route({
    method: 'GET',
    path: '/app/log/private/historical_receipt',
    successDescription: 'Default response description',
  })
  .input(z.object({ id: Uint64Schema }))
  .output(LoggingGetReceiptOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogPrivateInstallCommittedIndex = os
  .route({
    method: 'POST',
    path: '/app/log/private/install_committed_index',
    successStatus: 204,
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogPrivateOptionalCommit = os
  .route({
    method: 'POST',
    path: '/app/log/private/optional_commit',
    successDescription: 'Default response description',
  })
  .input(
    z.object({
      wait_for_commit: BooleanSchema.exactOptional(),
      id: Uint64Schema,
      msg: StringSchema,
      record_claim: BooleanSchema.exactOptional(),
    }),
  )
  .output(BooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogPrivatePrefixCert = os
  .route({
    method: 'POST',
    path: '/app/log/private/prefix_cert',
    successDescription: 'Default response description',
  })
  .input(LoggingRecordInSchema)
  .output(BooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogPrivateRawTextId = os
  .route({
    method: 'POST',
    path: '/app/log/private/raw_text/{id}',
    successDescription: 'Default response description',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogPrivateUninstallCommittedIndex = os
  .route({
    method: 'POST',
    path: '/app/log/private/uninstall_committed_index',
    successStatus: 204,
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPublic = os
  .route({
    method: 'GET',
    path: '/app/log/public',
    successDescription: 'Default response description',
  })
  .input(z.object({ id: Uint64Schema }))
  .output(LoggingGetOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogPublic = os
  .route({
    method: 'POST',
    path: '/app/log/public',
    successDescription: 'Default response description',
  })
  .input(LoggingRecordInSchema)
  .output(BooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppLogPublic = os
  .route({
    method: 'DELETE',
    path: '/app/log/public',
    successDescription: 'Default response description',
  })
  .input(z.object({ id: Uint64Schema }))
  .output(BooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppLogPublicAll = os
  .route({
    method: 'DELETE',
    path: '/app/log/public/all',
    successDescription: 'Default response description',
  })
  .output(BooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPublicBackup = os
  .route({
    method: 'GET',
    path: '/app/log/public/backup',
    successDescription: 'Default response description',
  })
  .input(z.object({ id: Uint64Schema }))
  .output(LoggingGetOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPublicCoseEndorsements = os
  .route({
    method: 'GET',
    path: '/app/log/public/cose_endorsements',
    successDescription: 'Default response description',
  })
  .input(z.object({ identity_type: IdentityTypeSchema.exactOptional() }))
  .output(LoggingGetCoseEndorsementsOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPublicCoseReceipt = os
  .route({
    method: 'GET',
    path: '/app/log/public/cose_receipt',
    successStatus: 204,
    successDescription: 'Default response description',
  })
  .input(z.object({ identity_type: IdentityTypeSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPublicCoseSignature = os
  .route({
    method: 'GET',
    path: '/app/log/public/cose_signature',
    successDescription: 'Default response description',
  })
  .input(z.object({ identity_type: IdentityTypeSchema.exactOptional() }))
  .output(LoggingGetCoseSignatureOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPublicCount = os
  .route({
    method: 'GET',
    path: '/app/log/public/count',
    successDescription: 'Default response description',
  })
  .output(Uint64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPublicHistoricalRange = os
  .route({
    method: 'GET',
    path: '/app/log/public/historical/range',
    successDescription: 'Default response description',
  })
  .input(
    z.object({
      from_seqno: Uint64Schema.exactOptional(),
      to_seqno: Uint64Schema.exactOptional(),
      id: Uint64Schema,
    }),
  )
  .output(LoggingGetHistoricalRangeOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPublicHistoricalReceipt = os
  .route({
    method: 'GET',
    path: '/app/log/public/historical_receipt',
    successDescription: 'Default response description',
  })
  .input(z.object({ id: Uint64Schema }))
  .output(LoggingGetReceiptOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPublicTrustedKeys = os
  .route({
    method: 'GET',
    path: '/app/log/public/trusted_keys',
    successStatus: 204,
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogPublicVerifyCoseReceipt = os
  .route({
    method: 'GET',
    path: '/app/log/public/verify_cose_receipt',
    successStatus: 204,
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogRequestQuery = os
  .route({
    method: 'GET',
    path: '/app/log/request_query',
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppLogSignedStatement = os
  .route({
    method: 'POST',
    path: '/app/log/signed_statement',
    successStatus: 204,
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppLogTransparentStatement = os
  .route({
    method: 'GET',
    path: '/app/log/transparent_statement',
    successStatus: 204,
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppMultiAuth = os
  .route({
    method: 'POST',
    path: '/app/multi_auth',
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppReceipt = os
  .route({
    method: 'GET',
    path: '/app/receipt',
    summary: 'Receipt for a transaction',
    description: 'A signed statement from the service over a transaction entry in the ledger',
    successDescription: 'Default response description',
  })
  .input(z.object({ transaction_id: TransactionIdSchema }))
  .output(JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppReceiptCose = os
  .route({
    method: 'GET',
    path: '/app/receipt/cose',
    summary: 'COSE receipt for a transaction',
    description:
      'A COSE Sign1 envelope containing a signed statement from the service over a transaction entry in the ledger, with a Merkle proof in the unprotected header. See https://datatracker.ietf.org/doc/draft-ietf-scitt-receipts-ccf-profile/ for a complete description. The statement is signed by the CLASSICAL service identity, or by the PQ service identity if identity_type is PQ, in which case only transactions signed by a service with a PQ identity have a receipt.',
    successDescription: 'Default response description',
  })
  .input(
    z.object({
      transaction_id: TransactionIdSchema,
      identity_type: IdentityTypeSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppTx = os
  .route({
    method: 'GET',
    path: '/app/tx',
    summary: 'Current status of a transaction',
    description: 'Possible statuses returned are Unknown, Pending, Committed or Invalid.',
    successDescription: 'Default response description',
  })
  .input(z.object({ transaction_id: TransactionIdSchema }))
  .output(GetTxStatusOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
