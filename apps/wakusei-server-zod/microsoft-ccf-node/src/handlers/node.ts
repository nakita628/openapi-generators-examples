import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttestationSchema,
  BooleanSchema,
  ConsensusConfigDetailsSchema,
  GetAttestationsOutSchema,
  GetCommitOutSchema,
  GetHistoricalCacheInfoOutSchema,
  GetNetworkInfoOutSchema,
  GetNodeNodeInfoSchema,
  GetNodesOutSchema,
  GetQuotesOutSchema,
  GetServicePreviousIdentityOutSchema,
  GetStateOutSchema,
  GetTxStatusOutSchema,
  GetVersionOutSchema,
  IdentityTypeSchema,
  JWTRefreshMetricsSchema,
  JavaScriptMetricsSchema,
  JsonSchema,
  NodeMetricsSchema,
  QuoteSchema,
  SelfSignedNodeCertificateInfoSchema,
  ServiceConfigurationSchema,
  StringSchema,
  StringToConsensusNodeConfigSchema,
  TransactionIdSchema,
  Uint64Schema,
} from '../components'

export const getNodeApi = os
  .route({
    method: 'GET',
    path: '/node/api',
    summary: 'OpenAPI schema',
    successDescription: 'Default response description',
  })
  .output(JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeAttestations = os
  .route({
    method: 'GET',
    path: '/node/attestations',
    successDescription: 'Default response description',
  })
  .output(GetAttestationsOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeAttestationsSelf = os
  .route({
    method: 'GET',
    path: '/node/attestations/self',
    successDescription: 'Default response description',
  })
  .output(AttestationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeBackup = os
  .route({
    method: 'GET',
    path: '/node/backup',
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeCommit = os
  .route({
    method: 'GET',
    path: '/node/commit',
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

export const getNodeConfig = os
  .route({
    method: 'GET',
    path: '/node/config',
    successDescription: 'Default response description',
  })
  .output(StringToConsensusNodeConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeConsensus = os
  .route({
    method: 'GET',
    path: '/node/consensus',
    successDescription: 'Default response description',
  })
  .output(ConsensusConfigDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeHistoricalCache = os
  .route({
    method: 'GET',
    path: '/node/historical_cache',
    successDescription: 'Default response description',
  })
  .output(GetHistoricalCacheInfoOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeIndexStrategies = os
  .route({
    method: 'GET',
    path: '/node/index/strategies',
    successDescription: 'Default response description',
  })
  .output(JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeJsMetrics = os
  .route({
    method: 'GET',
    path: '/node/js_metrics',
    successDescription: 'Default response description',
  })
  .output(JavaScriptMetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeJwtKeysRefreshMetrics = os
  .route({
    method: 'GET',
    path: '/node/jwt_keys/refresh/metrics',
    successDescription: 'Default response description',
  })
  .output(JWTRefreshMetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeLedgerChunk = os
  .route({
    method: 'GET',
    path: '/node/ledger_chunk',
    summary: 'Download ledger chunk',
    description:
      "Redirect to the corresponding /node/ledger_chunk/{chunk_name} endpoint for the ledger chunk including the sequence number specified in the 'since' query parameter. If 'include_committed_prefix' is true and no committed file is available, this may temporarily redirect to a synthetic committed-prefix resource.",
  })
  .input(z.object({ since: Uint64Schema, include_committed_prefix: BooleanSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeLedgerChunkCommittedPrefixChunkName = os
  .route({
    method: 'GET',
    path: '/node/ledger_chunk/committed_prefix/{chunk_name}',
    summary: 'Download committed ledger prefix',
    description:
      'Download a synthetic chunk containing only committed ledger entries. Supports HTTP Range and digest headers. The resource is not a canonical .committed ledger file and must not be used for recovery.',
    successDescription: 'The requested committed ledger prefix.',
  })
  .input(z.object({ chunk_name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeLedgerChunkChunkName = os
  .route({
    method: 'GET',
    path: '/node/ledger_chunk/{chunk_name}',
    summary: 'Download ledger chunk',
    description:
      'Download a specific ledger chunk by name. Supports HTTP Range header for partial downloads.',
    successDescription: 'The requested ledger chunk.',
  })
  .input(z.object({ chunk_name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeMetrics = os
  .route({
    method: 'GET',
    path: '/node/metrics',
    successDescription: 'Default response description',
  })
  .output(NodeMetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeNetwork = os
  .route({
    method: 'GET',
    path: '/node/network',
    successDescription: 'Default response description',
  })
  .output(GetNetworkInfoOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeNetworkNodes = os
  .route({
    method: 'GET',
    path: '/node/network/nodes',
    successDescription: 'Default response description',
  })
  .input(
    z.object({
      host: StringSchema.exactOptional(),
      port: StringSchema.exactOptional(),
      status: StringSchema.exactOptional(),
    }),
  )
  .output(GetNodesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeNetworkNodesPrimary = os
  .route({
    method: 'GET',
    path: '/node/network/nodes/primary',
    successDescription: 'Default response description',
  })
  .output(GetNodeNodeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeNetworkNodesSelf = os
  .route({
    method: 'GET',
    path: '/node/network/nodes/self',
    successDescription: 'Default response description',
  })
  .output(GetNodeNodeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeNetworkNodesNodeId = os
  .route({
    method: 'GET',
    path: '/node/network/nodes/{node_id}',
    successDescription: 'Default response description',
  })
  .input(z.object({ node_id: z.string() }))
  .output(GetNodeNodeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNodeNetworkNodesNodeId = os
  .route({
    method: 'DELETE',
    path: '/node/network/nodes/{node_id}',
    successDescription: 'Default response description',
  })
  .input(z.object({ node_id: z.string() }))
  .output(BooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeNetworkRemovableNodes = os
  .route({
    method: 'GET',
    path: '/node/network/removable_nodes',
    successDescription: 'Default response description',
  })
  .output(GetNodesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodePrimary = os
  .route({
    method: 'GET',
    path: '/node/primary',
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeQuotes = os
  .route({
    method: 'GET',
    path: '/node/quotes',
    successDescription: 'Default response description',
  })
  .output(GetQuotesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeQuotesSelf = os
  .route({
    method: 'GET',
    path: '/node/quotes/self',
    successDescription: 'Default response description',
  })
  .output(QuoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeReadyApp = os
  .route({
    method: 'GET',
    path: '/node/ready/app',
    successStatus: 204,
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeReadyGov = os
  .route({
    method: 'GET',
    path: '/node/ready/gov',
    successStatus: 204,
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeReceipt = os
  .route({
    method: 'GET',
    path: '/node/receipt',
    summary: 'Receipt for a transaction',
    description: 'A signed statement from the service over a transaction entry in the ledger',
    successDescription: 'Default response description',
  })
  .input(z.object({ transaction_id: TransactionIdSchema }))
  .output(JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeReceiptCose = os
  .route({
    method: 'GET',
    path: '/node/receipt/cose',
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

export const getNodeSelfSignedCertificate = os
  .route({
    method: 'GET',
    path: '/node/self_signed_certificate',
    successDescription: 'Default response description',
  })
  .output(SelfSignedNodeCertificateInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeServiceConfiguration = os
  .route({
    method: 'GET',
    path: '/node/service/configuration',
    successDescription: 'Default response description',
  })
  .output(ServiceConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeServicePreviousIdentity = os
  .route({
    method: 'GET',
    path: '/node/service/previous_identity',
    successDescription: 'Default response description',
  })
  .output(GetServicePreviousIdentityOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeSnapshot = os
  .route({ method: 'GET', path: '/node/snapshot' })
  .input(z.object({ since: Uint64Schema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeSnapshotSnapshotName = os
  .route({
    method: 'GET',
    path: '/node/snapshot/{snapshot_name}',
    successDescription: 'The requested snapshot.',
  })
  .input(z.object({ snapshot_name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNodeSnapshotCreate = os
  .route({
    method: 'POST',
    path: '/node/snapshot:create',
    successStatus: 204,
    successDescription: 'Default response description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeState = os
  .route({ method: 'GET', path: '/node/state', successDescription: 'Default response description' })
  .output(GetStateOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeTx = os
  .route({
    method: 'GET',
    path: '/node/tx',
    summary: 'Current status of a transaction',
    description: 'Possible statuses returned are Unknown, Pending, Committed or Invalid.',
    successDescription: 'Default response description',
  })
  .input(z.object({ transaction_id: TransactionIdSchema }))
  .output(GetTxStatusOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNodeVersion = os
  .route({
    method: 'GET',
    path: '/node/version',
    successDescription: 'Default response description',
  })
  .output(GetVersionOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
