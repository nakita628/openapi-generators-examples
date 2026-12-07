import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const nodeRouter = t.router({
  getNodeApi: t.procedure.output(JsonSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeAttestations: t.procedure.output(GetAttestationsOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeAttestationsSelf: t.procedure.output(AttestationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeBackup: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeCommit: t.procedure
    .input(v.partial(v.object({ view_history: BooleanSchema, view_history_since: Uint64Schema })))
    .output(GetCommitOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeConfig: t.procedure.output(StringToConsensusNodeConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeConsensus: t.procedure.output(ConsensusConfigDetailsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeHistoricalCache: t.procedure.output(GetHistoricalCacheInfoOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeIndexStrategies: t.procedure.output(JsonSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeJsMetrics: t.procedure.output(JavaScriptMetricsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeJwtKeysRefreshMetrics: t.procedure.output(JWTRefreshMetricsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeLedgerChunk: t.procedure
    .input(v.object({ since: Uint64Schema, include_committed_prefix: v.optional(BooleanSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headNodeLedgerChunk: t.procedure
    .input(v.object({ since: Uint64Schema, include_committed_prefix: v.optional(BooleanSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeLedgerChunkCommittedPrefixChunkName: t.procedure
    .input(v.object({ chunk_name: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headNodeLedgerChunkCommittedPrefixChunkName: t.procedure
    .input(v.object({ chunk_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeLedgerChunkChunkName: t.procedure.input(v.object({ chunk_name: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headNodeLedgerChunkChunkName: t.procedure
    .input(v.object({ chunk_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeMetrics: t.procedure.output(NodeMetricsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeNetwork: t.procedure.output(GetNetworkInfoOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeNetworkNodes: t.procedure
    .input(v.partial(v.object({ host: StringSchema, port: StringSchema, status: StringSchema })))
    .output(GetNodesOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeNetworkNodesPrimary: t.procedure.output(GetNodeNodeInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeNetworkNodesSelf: t.procedure.output(GetNodeNodeInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeNetworkNodesNodeId: t.procedure
    .input(v.object({ node_id: v.string() }))
    .output(GetNodeNodeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNodeNetworkNodesNodeId: t.procedure
    .input(v.object({ node_id: v.string() }))
    .output(BooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeNetworkRemovableNodes: t.procedure.output(GetNodesOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodePrimary: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headNodePrimary: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeQuotes: t.procedure.output(GetQuotesOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeQuotesSelf: t.procedure.output(QuoteSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeReadyApp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeReadyGov: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeReceipt: t.procedure
    .input(v.object({ transaction_id: TransactionIdSchema }))
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeReceiptCose: t.procedure
    .input(
      v.object({
        transaction_id: TransactionIdSchema,
        identity_type: v.optional(IdentityTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeSelfSignedCertificate: t.procedure
    .output(SelfSignedNodeCertificateInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeServiceConfiguration: t.procedure.output(ServiceConfigurationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeServicePreviousIdentity: t.procedure
    .output(GetServicePreviousIdentityOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeSnapshot: t.procedure.input(v.partial(v.object({ since: Uint64Schema }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headNodeSnapshot: t.procedure.input(v.partial(v.object({ since: Uint64Schema }))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeSnapshotSnapshotName: t.procedure
    .input(v.object({ snapshot_name: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headNodeSnapshotSnapshotName: t.procedure
    .input(v.object({ snapshot_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodeSnapshotCreate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeState: t.procedure.output(GetStateOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeTx: t.procedure
    .input(v.object({ transaction_id: TransactionIdSchema }))
    .output(GetTxStatusOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeVersion: t.procedure.output(GetVersionOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
