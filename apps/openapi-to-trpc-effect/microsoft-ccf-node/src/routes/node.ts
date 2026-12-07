import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getNodeApi: t.procedure.output(Schema.toStandardSchemaV1(JsonSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeAttestations: t.procedure
    .output(Schema.toStandardSchemaV1(GetAttestationsOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeAttestationsSelf: t.procedure
    .output(Schema.toStandardSchemaV1(AttestationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeBackup: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeCommit: t.procedure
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
  getNodeConfig: t.procedure
    .output(Schema.toStandardSchemaV1(StringToConsensusNodeConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeConsensus: t.procedure
    .output(Schema.toStandardSchemaV1(ConsensusConfigDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeHistoricalCache: t.procedure
    .output(Schema.toStandardSchemaV1(GetHistoricalCacheInfoOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeIndexStrategies: t.procedure.output(Schema.toStandardSchemaV1(JsonSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeJsMetrics: t.procedure
    .output(Schema.toStandardSchemaV1(JavaScriptMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeJwtKeysRefreshMetrics: t.procedure
    .output(Schema.toStandardSchemaV1(JWTRefreshMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeLedgerChunk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Uint64Schema,
          include_committed_prefix: Schema.optionalKey(BooleanSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headNodeLedgerChunk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Uint64Schema,
          include_committed_prefix: Schema.optionalKey(BooleanSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeLedgerChunkCommittedPrefixChunkName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ chunk_name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headNodeLedgerChunkCommittedPrefixChunkName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ chunk_name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeLedgerChunkChunkName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ chunk_name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headNodeLedgerChunkChunkName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ chunk_name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeMetrics: t.procedure.output(Schema.toStandardSchemaV1(NodeMetricsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeNetwork: t.procedure
    .output(Schema.toStandardSchemaV1(GetNetworkInfoOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeNetworkNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.optionalKey(StringSchema),
          port: Schema.optionalKey(StringSchema),
          status: Schema.optionalKey(StringSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetNodesOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeNetworkNodesPrimary: t.procedure
    .output(Schema.toStandardSchemaV1(GetNodeNodeInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeNetworkNodesSelf: t.procedure
    .output(Schema.toStandardSchemaV1(GetNodeNodeInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeNetworkNodesNodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetNodeNodeInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNodeNetworkNodesNodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeNetworkRemovableNodes: t.procedure
    .output(Schema.toStandardSchemaV1(GetNodesOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodePrimary: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headNodePrimary: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeQuotes: t.procedure.output(Schema.toStandardSchemaV1(GetQuotesOutSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeQuotesSelf: t.procedure.output(Schema.toStandardSchemaV1(QuoteSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeReadyApp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeReadyGov: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeReceipt: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: TransactionIdSchema })))
    .output(Schema.toStandardSchemaV1(JsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeReceiptCose: t.procedure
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
  getNodeSelfSignedCertificate: t.procedure
    .output(Schema.toStandardSchemaV1(SelfSignedNodeCertificateInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeServiceConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(ServiceConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeServicePreviousIdentity: t.procedure
    .output(Schema.toStandardSchemaV1(GetServicePreviousIdentityOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ since: Schema.optionalKey(Uint64Schema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headNodeSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ since: Schema.optionalKey(Uint64Schema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeSnapshotSnapshotName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ snapshot_name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headNodeSnapshotSnapshotName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ snapshot_name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodeSnapshotCreate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeState: t.procedure.output(Schema.toStandardSchemaV1(GetStateOutSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodeTx: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: TransactionIdSchema })))
    .output(Schema.toStandardSchemaV1(GetTxStatusOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodeVersion: t.procedure.output(Schema.toStandardSchemaV1(GetVersionOutSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
