import { Schema } from 'effect'

export const Base64stringSchema = Schema.String.check(Schema.isBase64())

export type Base64stringSchema = Schema.Schema.Type<typeof Base64stringSchema>

export const QuoteFormatSchema = Schema.Literals([
  'OE_SGX_v1',
  'Insecure_Virtual',
  'AMD_SEV_SNP_v1',
])

export type QuoteFormatSchema = Schema.Schema.Type<typeof QuoteFormatSchema>

export const StringSchema = Schema.String

export type StringSchema = Schema.Schema.Type<typeof StringSchema>

export const NodeIdSchema = Schema.String.check(
  Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  Schema.makeFilter((input) => [...input].length <= 3552, {
    expected: 'a string of at most 3552 characters',
  }),
)

export type NodeIdSchema = Schema.Schema.Type<typeof NodeIdSchema>

export const AttestationSchema = Schema.Struct({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: Schema.optionalKey(StringSchema),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: Schema.optionalKey(Base64stringSchema),
})

export type AttestationSchema = Schema.Schema.Type<typeof AttestationSchema>

export const AttestationArraySchema = Schema.Array(AttestationSchema)

export type AttestationArraySchema = Schema.Schema.Type<typeof AttestationArraySchema>

export const AuthoritySchema = Schema.Literals(['Node', 'Service', 'ACME', 'Unsecured'])

export type AuthoritySchema = Schema.Schema.Type<typeof AuthoritySchema>

export const BinarySchema = Schema.instanceOf(File)

export type BinarySchema = Schema.Schema.Type<typeof BinarySchema>

export const CCFErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ description: 'Response error message' }),
      ),
    }),
  ),
})

export type CCFErrorSchema = Schema.Schema.Type<typeof CCFErrorSchema>

export const Uint64Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(18446744073709552000),
)

export type Uint64Schema = Schema.Schema.Type<typeof Uint64Schema>

export const ConfigurationNodeInfoSchema = Schema.Struct({
  address: StringSchema,
  tls_address: Schema.optionalKey(StringSchema),
})

export type ConfigurationNodeInfoSchema = Schema.Schema.Type<typeof ConfigurationNodeInfoSchema>

export const NodeIdToConfigurationNodeInfoSchema = Schema.Record(
  Schema.String,
  ConfigurationNodeInfoSchema,
)

export type NodeIdToConfigurationNodeInfoSchema = Schema.Schema.Type<
  typeof NodeIdToConfigurationNodeInfoSchema
>

export const ConfigurationSchema = Schema.Struct({
  idx: Uint64Schema,
  nodes: NodeIdToConfigurationNodeInfoSchema,
  rid: Uint64Schema,
})

export type ConfigurationSchema = Schema.Schema.Type<typeof ConfigurationSchema>

export const ConfigurationArraySchema = Schema.Array(ConfigurationSchema)

export type ConfigurationArraySchema = Schema.Schema.Type<typeof ConfigurationArraySchema>

export const ConsensusDetailsAckSchema = Schema.Struct({
  last_received_ms: Uint64Schema,
  seqno: Uint64Schema,
})

export type ConsensusDetailsAckSchema = Schema.Schema.Type<typeof ConsensusDetailsAckSchema>

export const NodeIdToConsensusDetailsAckSchema = Schema.Record(
  Schema.String,
  ConsensusDetailsAckSchema,
)

export type NodeIdToConsensusDetailsAckSchema = Schema.Schema.Type<
  typeof NodeIdToConsensusDetailsAckSchema
>

export const LeadershipStateSchema = Schema.Literals([
  'None',
  'Leader',
  'Follower',
  'PreVoteCandidate',
  'Candidate',
])

export type LeadershipStateSchema = Schema.Schema.Type<typeof LeadershipStateSchema>

export const NodeIdToUint64Schema = Schema.Record(Schema.String, Uint64Schema)

export type NodeIdToUint64Schema = Schema.Schema.Type<typeof NodeIdToUint64Schema>

export const MembershipStateSchema = Schema.Literals(['Active', 'Retired'])

export type MembershipStateSchema = Schema.Schema.Type<typeof MembershipStateSchema>

export const ReconfigurationTypeSchema = Schema.Literals(['OneTransaction', 'TwoTransaction'])

export type ReconfigurationTypeSchema = Schema.Schema.Type<typeof ReconfigurationTypeSchema>

export const RetirementPhaseSchema = Schema.Literals([
  'Ordered',
  'Signed',
  'Completed',
  'RetiredCommitted',
])

export type RetirementPhaseSchema = Schema.Schema.Type<typeof RetirementPhaseSchema>

export const BooleanSchema = Schema.Boolean

export type BooleanSchema = Schema.Schema.Type<typeof BooleanSchema>

export const ConsensusDetailsSchema = Schema.Struct({
  acks: NodeIdToConsensusDetailsAckSchema,
  configs: ConfigurationArraySchema,
  current_view: Uint64Schema,
  leadership_state: Schema.optionalKey(LeadershipStateSchema),
  learners: Schema.optionalKey(NodeIdToUint64Schema),
  membership_state: MembershipStateSchema,
  primary_id: Schema.Union([NodeIdSchema, Schema.NullOr(Schema.Null)]),
  reconfiguration_type: Schema.optionalKey(ReconfigurationTypeSchema),
  retirement_phase: Schema.optionalKey(RetirementPhaseSchema),
  ticking: BooleanSchema,
})

export type ConsensusDetailsSchema = Schema.Schema.Type<typeof ConsensusDetailsSchema>

export const ConsensusConfigDetailsSchema = Schema.Struct({ details: ConsensusDetailsSchema })

export type ConsensusConfigDetailsSchema = Schema.Schema.Type<typeof ConsensusConfigDetailsSchema>

export const ConsensusNodeConfigSchema = Schema.Struct({ address: StringSchema })

export type ConsensusNodeConfigSchema = Schema.Schema.Type<typeof ConsensusNodeConfigSchema>

export const ConsensusTypeSchema = Schema.Literals(['CFT', 'BFT'])

export type ConsensusTypeSchema = Schema.Schema.Type<typeof ConsensusTypeSchema>

export const CoseSchema = Schema.instanceOf(File)

export type CoseSchema = Schema.Schema.Type<typeof CoseSchema>

export const EndorsementSchema = Schema.Struct({ authority: AuthoritySchema })

export type EndorsementSchema = Schema.Schema.Type<typeof EndorsementSchema>

export const GetAttestationsOutSchema = Schema.Struct({ attestations: AttestationArraySchema })

export type GetAttestationsOutSchema = Schema.Schema.Type<typeof GetAttestationsOutSchema>

export const TransactionIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+$/))

export type TransactionIdSchema = Schema.Schema.Type<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Schema.Array(TransactionIdSchema)

export type TransactionIdArraySchema = Schema.Schema.Type<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Schema.Struct({
  transaction_id: TransactionIdSchema,
  view_history: Schema.optionalKey(TransactionIdArraySchema),
})

export type GetCommitOutSchema = Schema.Schema.Type<typeof GetCommitOutSchema>

export const GetHistoricalCacheInfoOutSchema = Schema.Struct({ estimated_size: Uint64Schema })

export type GetHistoricalCacheInfoOutSchema = Schema.Schema.Type<
  typeof GetHistoricalCacheInfoOutSchema
>

export const PemSchema = Schema.String

export type PemSchema = Schema.Schema.Type<typeof PemSchema>

export const JsonSchema = Schema.Unknown

export type JsonSchema = Schema.Schema.Type<typeof JsonSchema>

export const ServiceStatusSchema = Schema.Literals([
  'Opening',
  'Open',
  'WaitingForRecoveryShares',
  'Recovering',
])

export type ServiceStatusSchema = Schema.Schema.Type<typeof ServiceStatusSchema>

export const GetNetworkInfoOutSchema = Schema.Struct({
  current_service_create_txid: Schema.Union([TransactionIdSchema, Schema.NullOr(Schema.Null)]),
  current_view: Schema.Union([Uint64Schema, Schema.NullOr(Schema.Null)]),
  pq_service_certificate: Schema.optionalKey(PemSchema),
  primary_id: Schema.Union([NodeIdSchema, Schema.NullOr(Schema.Null)]),
  recovery_count: Uint64Schema,
  service_certificate: PemSchema,
  service_data: JsonSchema,
  service_status: ServiceStatusSchema,
})

export type GetNetworkInfoOutSchema = Schema.Schema.Type<typeof GetNetworkInfoOutSchema>

export const NodeInfoNetworkV2NodeToNodeInterfaceSchema = Schema.Struct({
  bind_address: StringSchema,
  published_address: Schema.optionalKey(StringSchema),
})

export type NodeInfoNetworkV2NodeToNodeInterfaceSchema = Schema.Schema.Type<
  typeof NodeInfoNetworkV2NodeToNodeInterfaceSchema
>

export const StringArraySchema = Schema.Array(StringSchema)

export type StringArraySchema = Schema.Schema.Type<typeof StringArraySchema>

export const OperatorFeatureSchema = Schema.Literals([
  'SnapshotRead',
  'LedgerChunkRead',
  'SnapshotCreate',
])

export type OperatorFeatureSchema = Schema.Schema.Type<typeof OperatorFeatureSchema>

export const OperatorFeatureSetSchema = Schema.Array(OperatorFeatureSchema)

export type OperatorFeatureSetSchema = Schema.Schema.Type<typeof OperatorFeatureSetSchema>

export const SizeStringSchema = Schema.String.check(Schema.isPattern(/^[0-9]+(B|KB|MB|GB|TB|PB)?$/))

export type SizeStringSchema = Schema.Schema.Type<typeof SizeStringSchema>

export const Uint32Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(4294967295),
)

export type Uint32Schema = Schema.Schema.Type<typeof Uint32Schema>

export const ParserConfigurationSchema = Schema.Struct({
  max_body_size: Schema.optionalKey(SizeStringSchema),
  max_header_size: Schema.optionalKey(SizeStringSchema),
  max_headers_count: Schema.optionalKey(Uint32Schema),
  max_request_target_size: Schema.optionalKey(SizeStringSchema),
})

export type ParserConfigurationSchema = Schema.Schema.Type<typeof ParserConfigurationSchema>

export const RedirectionResolutionKindSchema = Schema.Literals(['NodeByRole', 'StaticAddress'])

export type RedirectionResolutionKindSchema = Schema.Schema.Type<
  typeof RedirectionResolutionKindSchema
>

export const RedirectionResolverConfigSchema = Schema.Struct({
  kind: RedirectionResolutionKindSchema,
  target: Schema.optionalKey(JsonSchema),
})

export type RedirectionResolverConfigSchema = Schema.Schema.Type<
  typeof RedirectionResolverConfigSchema
>

export const NodeInfoNetworkV2NetInterfaceRedirectionsSchema = Schema.Struct({
  to_backup: Schema.optionalKey(RedirectionResolverConfigSchema),
  to_primary: Schema.optionalKey(RedirectionResolverConfigSchema),
})

export type NodeInfoNetworkV2NetInterfaceRedirectionsSchema = Schema.Schema.Type<
  typeof NodeInfoNetworkV2NetInterfaceRedirectionsSchema
>

export const NodeInfoNetworkV2NetInterfaceSchema = Schema.Struct({
  accepted_endpoints: Schema.optionalKey(StringArraySchema),
  app_protocol: Schema.optionalKey(StringSchema),
  bind_address: StringSchema,
  enabled_operator_features: Schema.optionalKey(OperatorFeatureSetSchema),
  endorsement: Schema.optionalKey(EndorsementSchema),
  forwarding_timeout_ms: Schema.optionalKey(Uint64Schema),
  http_configuration: Schema.optionalKey(ParserConfigurationSchema),
  max_open_sessions_hard: Schema.optionalKey(Uint64Schema),
  max_open_sessions_soft: Schema.optionalKey(Uint64Schema),
  protocol: Schema.optionalKey(StringSchema),
  published_address: Schema.optionalKey(StringSchema),
  redirections: Schema.optionalKey(NodeInfoNetworkV2NetInterfaceRedirectionsSchema),
})

export type NodeInfoNetworkV2NetInterfaceSchema = Schema.Schema.Type<
  typeof NodeInfoNetworkV2NetInterfaceSchema
>

export const StringToNodeInfoNetworkV2NetInterfaceSchema = Schema.Record(
  Schema.String,
  NodeInfoNetworkV2NetInterfaceSchema,
)

export type StringToNodeInfoNetworkV2NetInterfaceSchema = Schema.Schema.Type<
  typeof StringToNodeInfoNetworkV2NetInterfaceSchema
>

export const NodeStatusSchema = Schema.Literals(['Pending', 'Trusted', 'Retired'])

export type NodeStatusSchema = Schema.Schema.Type<typeof NodeStatusSchema>

export const GetNodeNodeInfoSchema = Schema.Struct({
  last_written: Uint64Schema,
  node_data: JsonSchema,
  node_id: NodeIdSchema,
  node_to_node_tls_interface: Schema.optionalKey(NodeInfoNetworkV2NodeToNodeInterfaceSchema),
  primary: BooleanSchema,
  rpc_interfaces: StringToNodeInfoNetworkV2NetInterfaceSchema,
  status: NodeStatusSchema,
})

export type GetNodeNodeInfoSchema = Schema.Schema.Type<typeof GetNodeNodeInfoSchema>

export const GetNodeNodeInfoArraySchema = Schema.Array(GetNodeNodeInfoSchema)

export type GetNodeNodeInfoArraySchema = Schema.Schema.Type<typeof GetNodeNodeInfoArraySchema>

export const GetNodesOutSchema = Schema.Struct({ nodes: GetNodeNodeInfoArraySchema })

export type GetNodesOutSchema = Schema.Schema.Type<typeof GetNodesOutSchema>

export const QuoteSchema = Schema.Struct({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: Schema.optionalKey(StringSchema),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: Schema.optionalKey(Base64stringSchema),
})

export type QuoteSchema = Schema.Schema.Type<typeof QuoteSchema>

export const QuoteArraySchema = Schema.Array(QuoteSchema)

export type QuoteArraySchema = Schema.Schema.Type<typeof QuoteArraySchema>

export const GetQuotesOutSchema = Schema.Struct({ quotes: QuoteArraySchema })

export type GetQuotesOutSchema = Schema.Schema.Type<typeof GetQuotesOutSchema>

export const GetServicePreviousIdentityOutSchema = Schema.Struct({
  previous_service_identity: PemSchema,
})

export type GetServicePreviousIdentityOutSchema = Schema.Schema.Type<
  typeof GetServicePreviousIdentityOutSchema
>

export const CcfNodeStartupStateSchema = Schema.Literals([
  'Uninitialized',
  'Initialized',
  'Pending',
  'PartOfPublicNetwork',
  'PartOfNetwork',
  'ReadingPublicLedger',
  'ReadingPrivateLedger',
])

export type CcfNodeStartupStateSchema = Schema.Schema.Type<typeof CcfNodeStartupStateSchema>

export const GetStateOutSchema = Schema.Struct({
  last_recovered_seqno: Schema.optionalKey(Uint64Schema),
  last_signed_seqno: Uint64Schema,
  node_id: NodeIdSchema,
  recovery_target_seqno: Schema.optionalKey(Uint64Schema),
  startup_seqno: Uint64Schema,
  state: CcfNodeStartupStateSchema,
  stop_notice: BooleanSchema,
})

export type GetStateOutSchema = Schema.Schema.Type<typeof GetStateOutSchema>

export const TxStatusSchema = Schema.Literals(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatusSchema = Schema.Schema.Type<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Schema.Struct({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOutSchema = Schema.Schema.Type<typeof GetTxStatusOutSchema>

export const GetVersionOutSchema = Schema.Struct({
  ccf_version: StringSchema,
  quickjs_version: StringSchema,
  unsafe: BooleanSchema,
})

export type GetVersionOutSchema = Schema.Schema.Type<typeof GetVersionOutSchema>

export const IdentityTypeSchema = Schema.Literals(['CLASSICAL', 'PQ'])

export type IdentityTypeSchema = Schema.Schema.Type<typeof IdentityTypeSchema>

export const JWTRefreshMetricsSchema = Schema.Struct({
  attempts: Uint64Schema,
  failures: Uint64Schema,
  successes: Uint64Schema,
})

export type JWTRefreshMetricsSchema = Schema.Schema.Type<typeof JWTRefreshMetricsSchema>

export const JavaScriptMetricsSchema = Schema.Struct({
  bytecode_size: Uint64Schema,
  bytecode_used: BooleanSchema,
  max_cached_interpreters: Uint64Schema,
  max_execution_time: Uint64Schema,
  max_heap_size: Uint64Schema,
  max_stack_size: Uint64Schema,
})

export type JavaScriptMetricsSchema = Schema.Schema.Type<typeof JavaScriptMetricsSchema>

export const SessionMetricsErrorsSchema = Schema.Struct({
  parsing: Uint64Schema,
  request_header_too_large: Uint64Schema,
  request_payload_too_large: Uint64Schema,
  request_target_too_long: Uint64Schema,
})

export type SessionMetricsErrorsSchema = Schema.Schema.Type<typeof SessionMetricsErrorsSchema>

export const SessionMetricsPerInterfaceSchema = Schema.Struct({
  active: Uint64Schema,
  errors: SessionMetricsErrorsSchema,
  hard_cap: Uint64Schema,
  peak: Uint64Schema,
  soft_cap: Uint64Schema,
})

export type SessionMetricsPerInterfaceSchema = Schema.Schema.Type<
  typeof SessionMetricsPerInterfaceSchema
>

export const StringToSessionMetricsPerInterfaceSchema = Schema.Record(
  Schema.String,
  SessionMetricsPerInterfaceSchema,
)

export type StringToSessionMetricsPerInterfaceSchema = Schema.Schema.Type<
  typeof StringToSessionMetricsPerInterfaceSchema
>

export const SessionMetricsSchema = Schema.Struct({
  active: Uint64Schema,
  interfaces: StringToSessionMetricsPerInterfaceSchema,
  peak: Uint64Schema,
})

export type SessionMetricsSchema = Schema.Schema.Type<typeof SessionMetricsSchema>

export const NodeMetricsSchema = Schema.Struct({ sessions: SessionMetricsSchema })

export type NodeMetricsSchema = Schema.Schema.Type<typeof NodeMetricsSchema>

export const SelfSignedNodeCertificateInfoSchema = Schema.Struct({
  self_signed_certificate: PemSchema,
})

export type SelfSignedNodeCertificateInfoSchema = Schema.Schema.Type<
  typeof SelfSignedNodeCertificateInfoSchema
>

export const ServiceConfigurationSchema = Schema.Struct({
  consensus: Schema.optionalKey(ConsensusTypeSchema),
  maximum_node_certificate_validity_days: Schema.optionalKey(Uint64Schema),
  maximum_service_certificate_validity_days: Schema.optionalKey(Uint64Schema),
  recent_cose_proposals_window_size: Schema.optionalKey(Uint64Schema),
  reconfiguration_type: Schema.optionalKey(ReconfigurationTypeSchema),
  recovery_threshold: Uint64Schema,
})

export type ServiceConfigurationSchema = Schema.Schema.Type<typeof ServiceConfigurationSchema>

export const StringToConsensusNodeConfigSchema = Schema.Record(
  Schema.String,
  ConsensusNodeConfigSchema,
)

export type StringToConsensusNodeConfigSchema = Schema.Schema.Type<
  typeof StringToConsensusNodeConfigSchema
>
