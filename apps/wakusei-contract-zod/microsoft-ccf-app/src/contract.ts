import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getAppApi: oc
    .route({
      method: 'GET',
      path: '/app/api',
      summary: 'OpenAPI schema',
      successDescription: 'Default response description',
    })
    .output(JsonSchema),
  getAppCommit: oc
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
    .output(GetCommitOutSchema),
  getAppCoseSignaturesConfig: oc.route({
    method: 'GET',
    path: '/app/cose_signatures_config',
    successStatus: 204,
    successDescription: 'Default response description',
  }),
  getAppCustomAuth: oc
    .route({
      method: 'GET',
      path: '/app/custom_auth',
      successDescription: 'Default response description',
    })
    .output(JsonSchema),
  getAppLogBlockingPrivate: oc
    .route({
      method: 'GET',
      path: '/app/log/blocking/private',
      successDescription: 'Default response description',
    })
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema),
  postAppLogBlockingPrivate: oc
    .route({
      method: 'POST',
      path: '/app/log/blocking/private',
      successDescription: 'Default response description',
    })
    .input(LoggingRecordInSchema)
    .output(BooleanSchema),
  postAppLogBlockingPrivateReceipt: oc.route({
    method: 'POST',
    path: '/app/log/blocking/private/receipt',
    successDescription: 'Default response description',
  }),
  postAppLogCoseSignedContent: oc.route({
    method: 'POST',
    path: '/app/log/cose_signed_content',
    successDescription: 'Default response description',
  }),
  getAppLogPrivate: oc
    .route({
      method: 'GET',
      path: '/app/log/private',
      successDescription: 'Default response description',
    })
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema),
  postAppLogPrivate: oc
    .route({
      method: 'POST',
      path: '/app/log/private',
      successDescription: 'Default response description',
    })
    .input(LoggingRecordInSchema)
    .output(BooleanSchema),
  deleteAppLogPrivate: oc
    .route({
      method: 'DELETE',
      path: '/app/log/private',
      successDescription: 'Default response description',
    })
    .input(z.object({ id: Uint64Schema }))
    .output(BooleanSchema),
  postAppLogPrivateAdminOnly: oc
    .route({
      method: 'POST',
      path: '/app/log/private/admin_only',
      successDescription: 'Default response description',
    })
    .input(LoggingRecordInSchema)
    .output(BooleanSchema),
  deleteAppLogPrivateAll: oc
    .route({
      method: 'DELETE',
      path: '/app/log/private/all',
      successDescription: 'Default response description',
    })
    .output(BooleanSchema),
  postAppLogPrivateAnonymous: oc
    .route({
      method: 'POST',
      path: '/app/log/private/anonymous',
      successDescription: 'Default response description',
    })
    .input(LoggingRecordInSchema)
    .output(BooleanSchema),
  postAppLogPrivateAnonymousV2: oc
    .route({
      method: 'POST',
      path: '/app/log/private/anonymous/v2',
      successDescription: 'Default response description',
    })
    .input(LoggingRecordInSchema)
    .output(LoggingPutOutSchema),
  getAppLogPrivateBackup: oc
    .route({
      method: 'GET',
      path: '/app/log/private/backup',
      successDescription: 'Default response description',
    })
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema),
  getAppLogPrivateCommitted: oc
    .route({
      method: 'GET',
      path: '/app/log/private/committed',
      successDescription: 'Default response description',
    })
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema),
  getAppLogPrivateCount: oc
    .route({
      method: 'GET',
      path: '/app/log/private/count',
      successDescription: 'Default response description',
    })
    .output(Uint64Schema),
  getAppLogPrivateHistorical: oc
    .route({
      method: 'GET',
      path: '/app/log/private/historical',
      successDescription: 'Default response description',
    })
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema),
  getAppLogPrivateHistoricalHandle: oc
    .route({
      method: 'GET',
      path: '/app/log/private/historical/handle',
      successDescription: 'Default response description',
    })
    .input(z.object({ handle: Uint64Schema, seqno: Uint64Schema }))
    .output(JsonSchema),
  getAppLogPrivateHistoricalSparse: oc
    .route({
      method: 'GET',
      path: '/app/log/private/historical/sparse',
      successDescription: 'Default response description',
    })
    .input(z.object({ seqnos: StringSchema, id: Uint64Schema }))
    .output(LoggingGetHistoricalRangeOutSchema),
  getAppLogPrivateHistoricalReceipt: oc
    .route({
      method: 'GET',
      path: '/app/log/private/historical_receipt',
      successDescription: 'Default response description',
    })
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetReceiptOutSchema),
  postAppLogPrivateInstallCommittedIndex: oc.route({
    method: 'POST',
    path: '/app/log/private/install_committed_index',
    successStatus: 204,
    successDescription: 'Default response description',
  }),
  postAppLogPrivateOptionalCommit: oc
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
    .output(BooleanSchema),
  postAppLogPrivatePrefixCert: oc
    .route({
      method: 'POST',
      path: '/app/log/private/prefix_cert',
      successDescription: 'Default response description',
    })
    .input(LoggingRecordInSchema)
    .output(BooleanSchema),
  postAppLogPrivateRawTextId: oc
    .route({
      method: 'POST',
      path: '/app/log/private/raw_text/{id}',
      successDescription: 'Default response description',
    })
    .input(z.object({ id: z.string() })),
  postAppLogPrivateUninstallCommittedIndex: oc.route({
    method: 'POST',
    path: '/app/log/private/uninstall_committed_index',
    successStatus: 204,
    successDescription: 'Default response description',
  }),
  getAppLogPublic: oc
    .route({
      method: 'GET',
      path: '/app/log/public',
      successDescription: 'Default response description',
    })
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema),
  postAppLogPublic: oc
    .route({
      method: 'POST',
      path: '/app/log/public',
      successDescription: 'Default response description',
    })
    .input(LoggingRecordInSchema)
    .output(BooleanSchema),
  deleteAppLogPublic: oc
    .route({
      method: 'DELETE',
      path: '/app/log/public',
      successDescription: 'Default response description',
    })
    .input(z.object({ id: Uint64Schema }))
    .output(BooleanSchema),
  deleteAppLogPublicAll: oc
    .route({
      method: 'DELETE',
      path: '/app/log/public/all',
      successDescription: 'Default response description',
    })
    .output(BooleanSchema),
  getAppLogPublicBackup: oc
    .route({
      method: 'GET',
      path: '/app/log/public/backup',
      successDescription: 'Default response description',
    })
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetOutSchema),
  getAppLogPublicCoseEndorsements: oc
    .route({
      method: 'GET',
      path: '/app/log/public/cose_endorsements',
      successDescription: 'Default response description',
    })
    .input(z.object({ identity_type: IdentityTypeSchema.exactOptional() }))
    .output(LoggingGetCoseEndorsementsOutSchema),
  getAppLogPublicCoseReceipt: oc
    .route({
      method: 'GET',
      path: '/app/log/public/cose_receipt',
      successStatus: 204,
      successDescription: 'Default response description',
    })
    .input(z.object({ identity_type: IdentityTypeSchema.exactOptional() })),
  getAppLogPublicCoseSignature: oc
    .route({
      method: 'GET',
      path: '/app/log/public/cose_signature',
      successDescription: 'Default response description',
    })
    .input(z.object({ identity_type: IdentityTypeSchema.exactOptional() }))
    .output(LoggingGetCoseSignatureOutSchema),
  getAppLogPublicCount: oc
    .route({
      method: 'GET',
      path: '/app/log/public/count',
      successDescription: 'Default response description',
    })
    .output(Uint64Schema),
  getAppLogPublicHistoricalRange: oc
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
    .output(LoggingGetHistoricalRangeOutSchema),
  getAppLogPublicHistoricalReceipt: oc
    .route({
      method: 'GET',
      path: '/app/log/public/historical_receipt',
      successDescription: 'Default response description',
    })
    .input(z.object({ id: Uint64Schema }))
    .output(LoggingGetReceiptOutSchema),
  getAppLogPublicTrustedKeys: oc.route({
    method: 'GET',
    path: '/app/log/public/trusted_keys',
    successStatus: 204,
    successDescription: 'Default response description',
  }),
  getAppLogPublicVerifyCoseReceipt: oc.route({
    method: 'GET',
    path: '/app/log/public/verify_cose_receipt',
    successStatus: 204,
    successDescription: 'Default response description',
  }),
  getAppLogRequestQuery: oc.route({
    method: 'GET',
    path: '/app/log/request_query',
    successDescription: 'Default response description',
  }),
  postAppLogSignedStatement: oc.route({
    method: 'POST',
    path: '/app/log/signed_statement',
    successStatus: 204,
    successDescription: 'Default response description',
  }),
  getAppLogTransparentStatement: oc.route({
    method: 'GET',
    path: '/app/log/transparent_statement',
    successStatus: 204,
    successDescription: 'Default response description',
  }),
  postAppMultiAuth: oc.route({
    method: 'POST',
    path: '/app/multi_auth',
    successDescription: 'Default response description',
  }),
  getAppReceipt: oc
    .route({
      method: 'GET',
      path: '/app/receipt',
      summary: 'Receipt for a transaction',
      description: 'A signed statement from the service over a transaction entry in the ledger',
      successDescription: 'Default response description',
    })
    .input(z.object({ transaction_id: TransactionIdSchema }))
    .output(JsonSchema),
  getAppReceiptCose: oc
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
    ),
  getAppTx: oc
    .route({
      method: 'GET',
      path: '/app/tx',
      summary: 'Current status of a transaction',
      description: 'Possible statuses returned are Unknown, Pending, Committed or Invalid.',
      successDescription: 'Default response description',
    })
    .input(z.object({ transaction_id: TransactionIdSchema }))
    .output(GetTxStatusOutSchema),
}
