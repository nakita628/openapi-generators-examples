import * as v from 'valibot'

export const Base64stringSchema = v.pipe(v.string(), v.base64())

export type Base64stringSchema = v.InferOutput<typeof Base64stringSchema>

export const QuoteFormatSchema = v.picklist(['OE_SGX_v1', 'Insecure_Virtual', 'AMD_SEV_SNP_v1'])

export type QuoteFormatSchema = v.InferOutput<typeof QuoteFormatSchema>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const NodeIdSchema = v.pipe(
  v.string(),
  v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  v.maxCodePoints(3552),
)

export type NodeIdSchema = v.InferOutput<typeof NodeIdSchema>

export const AttestationSchema = v.object({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: v.optional(StringSchema),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: v.optional(Base64stringSchema),
})

export type AttestationSchema = v.InferOutput<typeof AttestationSchema>

export const AttestationArraySchema = v.array(AttestationSchema)

export type AttestationArraySchema = v.InferOutput<typeof AttestationArraySchema>

export const AuthoritySchema = v.picklist(['Node', 'Service', 'ACME', 'Unsecured'])

export type AuthoritySchema = v.InferOutput<typeof AuthoritySchema>

export const BinarySchema = v.file()

export type BinarySchema = v.InferOutput<typeof BinarySchema>

export const CCFErrorSchema = v.partial(
  v.object({
    error: v.partial(
      v.object({
        code: v.pipe(
          v.string(),
          v.description(
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
          ),
        ),
        message: v.pipe(v.string(), v.description('Response error message')),
      }),
    ),
  }),
)

export type CCFErrorSchema = v.InferOutput<typeof CCFErrorSchema>

export const Uint64Schema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(18446744073709552000),
)

export type Uint64Schema = v.InferOutput<typeof Uint64Schema>

export const ConfigurationNodeInfoSchema = v.object({
  address: StringSchema,
  tls_address: v.optional(StringSchema),
})

export type ConfigurationNodeInfoSchema = v.InferOutput<typeof ConfigurationNodeInfoSchema>

export const NodeIdToConfigurationNodeInfoSchema = v.record(v.string(), ConfigurationNodeInfoSchema)

export type NodeIdToConfigurationNodeInfoSchema = v.InferOutput<
  typeof NodeIdToConfigurationNodeInfoSchema
>

export const ConfigurationSchema = v.object({
  idx: Uint64Schema,
  nodes: NodeIdToConfigurationNodeInfoSchema,
  rid: Uint64Schema,
})

export type ConfigurationSchema = v.InferOutput<typeof ConfigurationSchema>

export const ConfigurationArraySchema = v.array(ConfigurationSchema)

export type ConfigurationArraySchema = v.InferOutput<typeof ConfigurationArraySchema>

export const ConsensusDetailsAckSchema = v.object({
  last_received_ms: Uint64Schema,
  seqno: Uint64Schema,
})

export type ConsensusDetailsAckSchema = v.InferOutput<typeof ConsensusDetailsAckSchema>

export const NodeIdToConsensusDetailsAckSchema = v.record(v.string(), ConsensusDetailsAckSchema)

export type NodeIdToConsensusDetailsAckSchema = v.InferOutput<
  typeof NodeIdToConsensusDetailsAckSchema
>

export const LeadershipStateSchema = v.picklist([
  'None',
  'Leader',
  'Follower',
  'PreVoteCandidate',
  'Candidate',
])

export type LeadershipStateSchema = v.InferOutput<typeof LeadershipStateSchema>

export const NodeIdToUint64Schema = v.record(v.string(), Uint64Schema)

export type NodeIdToUint64Schema = v.InferOutput<typeof NodeIdToUint64Schema>

export const MembershipStateSchema = v.picklist(['Active', 'Retired'])

export type MembershipStateSchema = v.InferOutput<typeof MembershipStateSchema>

export const ReconfigurationTypeSchema = v.picklist(['OneTransaction', 'TwoTransaction'])

export type ReconfigurationTypeSchema = v.InferOutput<typeof ReconfigurationTypeSchema>

export const RetirementPhaseSchema = v.picklist([
  'Ordered',
  'Signed',
  'Completed',
  'RetiredCommitted',
])

export type RetirementPhaseSchema = v.InferOutput<typeof RetirementPhaseSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const ConsensusDetailsSchema = v.object({
  acks: NodeIdToConsensusDetailsAckSchema,
  configs: ConfigurationArraySchema,
  current_view: Uint64Schema,
  leadership_state: v.optional(LeadershipStateSchema),
  learners: v.optional(NodeIdToUint64Schema),
  membership_state: MembershipStateSchema,
  primary_id: v.union([NodeIdSchema, v.nullable(v.null())]),
  reconfiguration_type: v.optional(ReconfigurationTypeSchema),
  retirement_phase: v.optional(RetirementPhaseSchema),
  ticking: BooleanSchema,
})

export type ConsensusDetailsSchema = v.InferOutput<typeof ConsensusDetailsSchema>

export const ConsensusConfigDetailsSchema = v.object({ details: ConsensusDetailsSchema })

export type ConsensusConfigDetailsSchema = v.InferOutput<typeof ConsensusConfigDetailsSchema>

export const ConsensusNodeConfigSchema = v.object({ address: StringSchema })

export type ConsensusNodeConfigSchema = v.InferOutput<typeof ConsensusNodeConfigSchema>

export const ConsensusTypeSchema = v.picklist(['CFT', 'BFT'])

export type ConsensusTypeSchema = v.InferOutput<typeof ConsensusTypeSchema>

export const CoseSchema = v.file()

export type CoseSchema = v.InferOutput<typeof CoseSchema>

export const EndorsementSchema = v.object({ authority: AuthoritySchema })

export type EndorsementSchema = v.InferOutput<typeof EndorsementSchema>

export const GetAttestationsOutSchema = v.object({ attestations: AttestationArraySchema })

export type GetAttestationsOutSchema = v.InferOutput<typeof GetAttestationsOutSchema>

export const TransactionIdSchema = v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+$/))

export type TransactionIdSchema = v.InferOutput<typeof TransactionIdSchema>

export const TransactionIdArraySchema = v.array(TransactionIdSchema)

export type TransactionIdArraySchema = v.InferOutput<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = v.object({
  transaction_id: TransactionIdSchema,
  view_history: v.optional(TransactionIdArraySchema),
})

export type GetCommitOutSchema = v.InferOutput<typeof GetCommitOutSchema>

export const GetHistoricalCacheInfoOutSchema = v.object({ estimated_size: Uint64Schema })

export type GetHistoricalCacheInfoOutSchema = v.InferOutput<typeof GetHistoricalCacheInfoOutSchema>

export const PemSchema = v.string()

export type PemSchema = v.InferOutput<typeof PemSchema>

export const JsonSchema = v.any()

export type JsonSchema = v.InferOutput<typeof JsonSchema>

export const ServiceStatusSchema = v.picklist([
  'Opening',
  'Open',
  'WaitingForRecoveryShares',
  'Recovering',
])

export type ServiceStatusSchema = v.InferOutput<typeof ServiceStatusSchema>

export const GetNetworkInfoOutSchema = v.object({
  current_service_create_txid: v.union([TransactionIdSchema, v.nullable(v.null())]),
  current_view: v.union([Uint64Schema, v.nullable(v.null())]),
  pq_service_certificate: v.optional(PemSchema),
  primary_id: v.union([NodeIdSchema, v.nullable(v.null())]),
  recovery_count: Uint64Schema,
  service_certificate: PemSchema,
  service_data: JsonSchema,
  service_status: ServiceStatusSchema,
})

export type GetNetworkInfoOutSchema = v.InferOutput<typeof GetNetworkInfoOutSchema>

export const NodeInfoNetworkV2NodeToNodeInterfaceSchema = v.object({
  bind_address: StringSchema,
  published_address: v.optional(StringSchema),
})

export type NodeInfoNetworkV2NodeToNodeInterfaceSchema = v.InferOutput<
  typeof NodeInfoNetworkV2NodeToNodeInterfaceSchema
>

export const StringArraySchema = v.array(StringSchema)

export type StringArraySchema = v.InferOutput<typeof StringArraySchema>

export const OperatorFeatureSchema = v.picklist([
  'SnapshotRead',
  'LedgerChunkRead',
  'SnapshotCreate',
])

export type OperatorFeatureSchema = v.InferOutput<typeof OperatorFeatureSchema>

export const OperatorFeatureSetSchema = v.array(OperatorFeatureSchema)

export type OperatorFeatureSetSchema = v.InferOutput<typeof OperatorFeatureSetSchema>

export const SizeStringSchema = v.pipe(v.string(), v.regex(/^[0-9]+(B|KB|MB|GB|TB|PB)?$/))

export type SizeStringSchema = v.InferOutput<typeof SizeStringSchema>

export const Uint32Schema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))

export type Uint32Schema = v.InferOutput<typeof Uint32Schema>

export const ParserConfigurationSchema = v.partial(
  v.object({
    max_body_size: SizeStringSchema,
    max_header_size: SizeStringSchema,
    max_headers_count: Uint32Schema,
    max_request_target_size: SizeStringSchema,
  }),
)

export type ParserConfigurationSchema = v.InferOutput<typeof ParserConfigurationSchema>

export const RedirectionResolutionKindSchema = v.picklist(['NodeByRole', 'StaticAddress'])

export type RedirectionResolutionKindSchema = v.InferOutput<typeof RedirectionResolutionKindSchema>

export const RedirectionResolverConfigSchema = v.object({
  kind: RedirectionResolutionKindSchema,
  target: v.optional(JsonSchema),
})

export type RedirectionResolverConfigSchema = v.InferOutput<typeof RedirectionResolverConfigSchema>

export const NodeInfoNetworkV2NetInterfaceRedirectionsSchema = v.partial(
  v.object({
    to_backup: RedirectionResolverConfigSchema,
    to_primary: RedirectionResolverConfigSchema,
  }),
)

export type NodeInfoNetworkV2NetInterfaceRedirectionsSchema = v.InferOutput<
  typeof NodeInfoNetworkV2NetInterfaceRedirectionsSchema
>

export const NodeInfoNetworkV2NetInterfaceSchema = v.object({
  accepted_endpoints: v.optional(StringArraySchema),
  app_protocol: v.optional(StringSchema),
  bind_address: StringSchema,
  enabled_operator_features: v.optional(OperatorFeatureSetSchema),
  endorsement: v.optional(EndorsementSchema),
  forwarding_timeout_ms: v.optional(Uint64Schema),
  http_configuration: v.optional(ParserConfigurationSchema),
  max_open_sessions_hard: v.optional(Uint64Schema),
  max_open_sessions_soft: v.optional(Uint64Schema),
  protocol: v.optional(StringSchema),
  published_address: v.optional(StringSchema),
  redirections: v.optional(NodeInfoNetworkV2NetInterfaceRedirectionsSchema),
})

export type NodeInfoNetworkV2NetInterfaceSchema = v.InferOutput<
  typeof NodeInfoNetworkV2NetInterfaceSchema
>

export const StringToNodeInfoNetworkV2NetInterfaceSchema = v.record(
  v.string(),
  NodeInfoNetworkV2NetInterfaceSchema,
)

export type StringToNodeInfoNetworkV2NetInterfaceSchema = v.InferOutput<
  typeof StringToNodeInfoNetworkV2NetInterfaceSchema
>

export const NodeStatusSchema = v.picklist(['Pending', 'Trusted', 'Retired'])

export type NodeStatusSchema = v.InferOutput<typeof NodeStatusSchema>

export const GetNodeNodeInfoSchema = v.object({
  last_written: Uint64Schema,
  node_data: JsonSchema,
  node_id: NodeIdSchema,
  node_to_node_tls_interface: v.optional(NodeInfoNetworkV2NodeToNodeInterfaceSchema),
  primary: BooleanSchema,
  rpc_interfaces: StringToNodeInfoNetworkV2NetInterfaceSchema,
  status: NodeStatusSchema,
})

export type GetNodeNodeInfoSchema = v.InferOutput<typeof GetNodeNodeInfoSchema>

export const GetNodeNodeInfoArraySchema = v.array(GetNodeNodeInfoSchema)

export type GetNodeNodeInfoArraySchema = v.InferOutput<typeof GetNodeNodeInfoArraySchema>

export const GetNodesOutSchema = v.object({ nodes: GetNodeNodeInfoArraySchema })

export type GetNodesOutSchema = v.InferOutput<typeof GetNodesOutSchema>

export const QuoteSchema = v.object({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: v.optional(StringSchema),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: v.optional(Base64stringSchema),
})

export type QuoteSchema = v.InferOutput<typeof QuoteSchema>

export const QuoteArraySchema = v.array(QuoteSchema)

export type QuoteArraySchema = v.InferOutput<typeof QuoteArraySchema>

export const GetQuotesOutSchema = v.object({ quotes: QuoteArraySchema })

export type GetQuotesOutSchema = v.InferOutput<typeof GetQuotesOutSchema>

export const GetServicePreviousIdentityOutSchema = v.object({
  previous_service_identity: PemSchema,
})

export type GetServicePreviousIdentityOutSchema = v.InferOutput<
  typeof GetServicePreviousIdentityOutSchema
>

export const CcfNodeStartupStateSchema = v.picklist([
  'Uninitialized',
  'Initialized',
  'Pending',
  'PartOfPublicNetwork',
  'PartOfNetwork',
  'ReadingPublicLedger',
  'ReadingPrivateLedger',
])

export type CcfNodeStartupStateSchema = v.InferOutput<typeof CcfNodeStartupStateSchema>

export const GetStateOutSchema = v.object({
  last_recovered_seqno: v.optional(Uint64Schema),
  last_signed_seqno: Uint64Schema,
  node_id: NodeIdSchema,
  recovery_target_seqno: v.optional(Uint64Schema),
  startup_seqno: Uint64Schema,
  state: CcfNodeStartupStateSchema,
  stop_notice: BooleanSchema,
})

export type GetStateOutSchema = v.InferOutput<typeof GetStateOutSchema>

export const TxStatusSchema = v.picklist(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatusSchema = v.InferOutput<typeof TxStatusSchema>

export const GetTxStatusOutSchema = v.object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOutSchema = v.InferOutput<typeof GetTxStatusOutSchema>

export const GetVersionOutSchema = v.object({
  ccf_version: StringSchema,
  quickjs_version: StringSchema,
  unsafe: BooleanSchema,
})

export type GetVersionOutSchema = v.InferOutput<typeof GetVersionOutSchema>

export const IdentityTypeSchema = v.picklist(['CLASSICAL', 'PQ'])

export type IdentityTypeSchema = v.InferOutput<typeof IdentityTypeSchema>

export const JWTRefreshMetricsSchema = v.object({
  attempts: Uint64Schema,
  failures: Uint64Schema,
  successes: Uint64Schema,
})

export type JWTRefreshMetricsSchema = v.InferOutput<typeof JWTRefreshMetricsSchema>

export const JavaScriptMetricsSchema = v.object({
  bytecode_size: Uint64Schema,
  bytecode_used: BooleanSchema,
  max_cached_interpreters: Uint64Schema,
  max_execution_time: Uint64Schema,
  max_heap_size: Uint64Schema,
  max_stack_size: Uint64Schema,
})

export type JavaScriptMetricsSchema = v.InferOutput<typeof JavaScriptMetricsSchema>

export const SessionMetricsErrorsSchema = v.object({
  parsing: Uint64Schema,
  request_header_too_large: Uint64Schema,
  request_payload_too_large: Uint64Schema,
  request_target_too_long: Uint64Schema,
})

export type SessionMetricsErrorsSchema = v.InferOutput<typeof SessionMetricsErrorsSchema>

export const SessionMetricsPerInterfaceSchema = v.object({
  active: Uint64Schema,
  errors: SessionMetricsErrorsSchema,
  hard_cap: Uint64Schema,
  peak: Uint64Schema,
  soft_cap: Uint64Schema,
})

export type SessionMetricsPerInterfaceSchema = v.InferOutput<
  typeof SessionMetricsPerInterfaceSchema
>

export const StringToSessionMetricsPerInterfaceSchema = v.record(
  v.string(),
  SessionMetricsPerInterfaceSchema,
)

export type StringToSessionMetricsPerInterfaceSchema = v.InferOutput<
  typeof StringToSessionMetricsPerInterfaceSchema
>

export const SessionMetricsSchema = v.object({
  active: Uint64Schema,
  interfaces: StringToSessionMetricsPerInterfaceSchema,
  peak: Uint64Schema,
})

export type SessionMetricsSchema = v.InferOutput<typeof SessionMetricsSchema>

export const NodeMetricsSchema = v.object({ sessions: SessionMetricsSchema })

export type NodeMetricsSchema = v.InferOutput<typeof NodeMetricsSchema>

export const SelfSignedNodeCertificateInfoSchema = v.object({ self_signed_certificate: PemSchema })

export type SelfSignedNodeCertificateInfoSchema = v.InferOutput<
  typeof SelfSignedNodeCertificateInfoSchema
>

export const ServiceConfigurationSchema = v.object({
  consensus: v.optional(ConsensusTypeSchema),
  maximum_node_certificate_validity_days: v.optional(Uint64Schema),
  maximum_service_certificate_validity_days: v.optional(Uint64Schema),
  recent_cose_proposals_window_size: v.optional(Uint64Schema),
  reconfiguration_type: v.optional(ReconfigurationTypeSchema),
  recovery_threshold: Uint64Schema,
})

export type ServiceConfigurationSchema = v.InferOutput<typeof ServiceConfigurationSchema>

export const StringToConsensusNodeConfigSchema = v.record(v.string(), ConsensusNodeConfigSchema)

export type StringToConsensusNodeConfigSchema = v.InferOutput<
  typeof StringToConsensusNodeConfigSchema
>
