import * as z from 'zod'

export const Base64stringSchema = z.base64()

export type Base64stringSchema = z.infer<typeof Base64stringSchema>

export const QuoteFormatSchema = z.enum(['OE_SGX_v1', 'Insecure_Virtual', 'AMD_SEV_SNP_v1'])

export type QuoteFormatSchema = z.infer<typeof QuoteFormatSchema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const NodeIdSchema = z
  .string()
  .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .max(3552)

export type NodeIdSchema = z.infer<typeof NodeIdSchema>

export const AttestationSchema = z.object({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: StringSchema.exactOptional(),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: Base64stringSchema.exactOptional(),
})

export type AttestationSchema = z.infer<typeof AttestationSchema>

export const AttestationArraySchema = z.array(AttestationSchema)

export type AttestationArraySchema = z.infer<typeof AttestationArraySchema>

export const AuthoritySchema = z.enum(['Node', 'Service', 'ACME', 'Unsecured'])

export type AuthoritySchema = z.infer<typeof AuthoritySchema>

export const BinarySchema = z.file()

export type BinarySchema = z.infer<typeof BinarySchema>

export const CCFErrorSchema = z.object({
  error: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
        })
        .exactOptional(),
      message: z.string().meta({ description: 'Response error message' }).exactOptional(),
    })
    .exactOptional(),
})

export type CCFErrorSchema = z.infer<typeof CCFErrorSchema>

export const Uint64Schema = z.int().min(0).max(18446744073709552000)

export type Uint64Schema = z.infer<typeof Uint64Schema>

export const ConfigurationNodeInfoSchema = z.object({
  address: StringSchema,
  tls_address: StringSchema.exactOptional(),
})

export type ConfigurationNodeInfoSchema = z.infer<typeof ConfigurationNodeInfoSchema>

export const NodeIdToConfigurationNodeInfoSchema = z.record(z.string(), ConfigurationNodeInfoSchema)

export type NodeIdToConfigurationNodeInfoSchema = z.infer<
  typeof NodeIdToConfigurationNodeInfoSchema
>

export const ConfigurationSchema = z.object({
  idx: Uint64Schema,
  nodes: NodeIdToConfigurationNodeInfoSchema,
  rid: Uint64Schema,
})

export type ConfigurationSchema = z.infer<typeof ConfigurationSchema>

export const ConfigurationArraySchema = z.array(ConfigurationSchema)

export type ConfigurationArraySchema = z.infer<typeof ConfigurationArraySchema>

export const ConsensusDetailsAckSchema = z.object({
  last_received_ms: Uint64Schema,
  seqno: Uint64Schema,
})

export type ConsensusDetailsAckSchema = z.infer<typeof ConsensusDetailsAckSchema>

export const NodeIdToConsensusDetailsAckSchema = z.record(z.string(), ConsensusDetailsAckSchema)

export type NodeIdToConsensusDetailsAckSchema = z.infer<typeof NodeIdToConsensusDetailsAckSchema>

export const LeadershipStateSchema = z.enum([
  'None',
  'Leader',
  'Follower',
  'PreVoteCandidate',
  'Candidate',
])

export type LeadershipStateSchema = z.infer<typeof LeadershipStateSchema>

export const NodeIdToUint64Schema = z.record(z.string(), Uint64Schema)

export type NodeIdToUint64Schema = z.infer<typeof NodeIdToUint64Schema>

export const MembershipStateSchema = z.enum(['Active', 'Retired'])

export type MembershipStateSchema = z.infer<typeof MembershipStateSchema>

export const ReconfigurationTypeSchema = z.enum(['OneTransaction', 'TwoTransaction'])

export type ReconfigurationTypeSchema = z.infer<typeof ReconfigurationTypeSchema>

export const RetirementPhaseSchema = z.enum(['Ordered', 'Signed', 'Completed', 'RetiredCommitted'])

export type RetirementPhaseSchema = z.infer<typeof RetirementPhaseSchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const ConsensusDetailsSchema = z.object({
  acks: NodeIdToConsensusDetailsAckSchema,
  configs: ConfigurationArraySchema,
  current_view: Uint64Schema,
  leadership_state: LeadershipStateSchema.exactOptional(),
  learners: NodeIdToUint64Schema.exactOptional(),
  membership_state: MembershipStateSchema,
  primary_id: z.union([NodeIdSchema, z.literal(null).nullable()]),
  reconfiguration_type: ReconfigurationTypeSchema.exactOptional(),
  retirement_phase: RetirementPhaseSchema.exactOptional(),
  ticking: BooleanSchema,
})

export type ConsensusDetailsSchema = z.infer<typeof ConsensusDetailsSchema>

export const ConsensusConfigDetailsSchema = z.object({ details: ConsensusDetailsSchema })

export type ConsensusConfigDetailsSchema = z.infer<typeof ConsensusConfigDetailsSchema>

export const ConsensusNodeConfigSchema = z.object({ address: StringSchema })

export type ConsensusNodeConfigSchema = z.infer<typeof ConsensusNodeConfigSchema>

export const ConsensusTypeSchema = z.enum(['CFT', 'BFT'])

export type ConsensusTypeSchema = z.infer<typeof ConsensusTypeSchema>

export const CoseSchema = z.file()

export type CoseSchema = z.infer<typeof CoseSchema>

export const EndorsementSchema = z.object({ authority: AuthoritySchema })

export type EndorsementSchema = z.infer<typeof EndorsementSchema>

export const GetAttestationsOutSchema = z.object({ attestations: AttestationArraySchema })

export type GetAttestationsOutSchema = z.infer<typeof GetAttestationsOutSchema>

export const TransactionIdSchema = z.string().regex(/^[0-9]+\.[0-9]+$/)

export type TransactionIdSchema = z.infer<typeof TransactionIdSchema>

export const TransactionIdArraySchema = z.array(TransactionIdSchema)

export type TransactionIdArraySchema = z.infer<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = z.object({
  transaction_id: TransactionIdSchema,
  view_history: TransactionIdArraySchema.exactOptional(),
})

export type GetCommitOutSchema = z.infer<typeof GetCommitOutSchema>

export const GetHistoricalCacheInfoOutSchema = z.object({ estimated_size: Uint64Schema })

export type GetHistoricalCacheInfoOutSchema = z.infer<typeof GetHistoricalCacheInfoOutSchema>

export const PemSchema = z.string()

export type PemSchema = z.infer<typeof PemSchema>

export const JsonSchema = z.any()

export type JsonSchema = z.infer<typeof JsonSchema>

export const ServiceStatusSchema = z.enum([
  'Opening',
  'Open',
  'WaitingForRecoveryShares',
  'Recovering',
])

export type ServiceStatusSchema = z.infer<typeof ServiceStatusSchema>

export const GetNetworkInfoOutSchema = z.object({
  current_service_create_txid: z.union([TransactionIdSchema, z.literal(null).nullable()]),
  current_view: z.union([Uint64Schema, z.literal(null).nullable()]),
  pq_service_certificate: PemSchema.exactOptional(),
  primary_id: z.union([NodeIdSchema, z.literal(null).nullable()]),
  recovery_count: Uint64Schema,
  service_certificate: PemSchema,
  service_data: JsonSchema,
  service_status: ServiceStatusSchema,
})

export type GetNetworkInfoOutSchema = z.infer<typeof GetNetworkInfoOutSchema>

export const NodeInfoNetworkV2NodeToNodeInterfaceSchema = z.object({
  bind_address: StringSchema,
  published_address: StringSchema.exactOptional(),
})

export type NodeInfoNetworkV2NodeToNodeInterfaceSchema = z.infer<
  typeof NodeInfoNetworkV2NodeToNodeInterfaceSchema
>

export const StringArraySchema = z.array(StringSchema)

export type StringArraySchema = z.infer<typeof StringArraySchema>

export const OperatorFeatureSchema = z.enum(['SnapshotRead', 'LedgerChunkRead', 'SnapshotCreate'])

export type OperatorFeatureSchema = z.infer<typeof OperatorFeatureSchema>

export const OperatorFeatureSetSchema = z.array(OperatorFeatureSchema)

export type OperatorFeatureSetSchema = z.infer<typeof OperatorFeatureSetSchema>

export const SizeStringSchema = z.string().regex(/^[0-9]+(B|KB|MB|GB|TB|PB)?$/)

export type SizeStringSchema = z.infer<typeof SizeStringSchema>

export const Uint32Schema = z.int().min(0).max(4294967295)

export type Uint32Schema = z.infer<typeof Uint32Schema>

export const ParserConfigurationSchema = z.object({
  max_body_size: SizeStringSchema.exactOptional(),
  max_header_size: SizeStringSchema.exactOptional(),
  max_headers_count: Uint32Schema.exactOptional(),
  max_request_target_size: SizeStringSchema.exactOptional(),
})

export type ParserConfigurationSchema = z.infer<typeof ParserConfigurationSchema>

export const RedirectionResolutionKindSchema = z.enum(['NodeByRole', 'StaticAddress'])

export type RedirectionResolutionKindSchema = z.infer<typeof RedirectionResolutionKindSchema>

export const RedirectionResolverConfigSchema = z.object({
  kind: RedirectionResolutionKindSchema,
  target: JsonSchema.exactOptional(),
})

export type RedirectionResolverConfigSchema = z.infer<typeof RedirectionResolverConfigSchema>

export const NodeInfoNetworkV2NetInterfaceRedirectionsSchema = z.object({
  to_backup: RedirectionResolverConfigSchema.exactOptional(),
  to_primary: RedirectionResolverConfigSchema.exactOptional(),
})

export type NodeInfoNetworkV2NetInterfaceRedirectionsSchema = z.infer<
  typeof NodeInfoNetworkV2NetInterfaceRedirectionsSchema
>

export const NodeInfoNetworkV2NetInterfaceSchema = z.object({
  accepted_endpoints: StringArraySchema.exactOptional(),
  app_protocol: StringSchema.exactOptional(),
  bind_address: StringSchema,
  enabled_operator_features: OperatorFeatureSetSchema.exactOptional(),
  endorsement: EndorsementSchema.exactOptional(),
  forwarding_timeout_ms: Uint64Schema.exactOptional(),
  http_configuration: ParserConfigurationSchema.exactOptional(),
  max_open_sessions_hard: Uint64Schema.exactOptional(),
  max_open_sessions_soft: Uint64Schema.exactOptional(),
  protocol: StringSchema.exactOptional(),
  published_address: StringSchema.exactOptional(),
  redirections: NodeInfoNetworkV2NetInterfaceRedirectionsSchema.exactOptional(),
})

export type NodeInfoNetworkV2NetInterfaceSchema = z.infer<
  typeof NodeInfoNetworkV2NetInterfaceSchema
>

export const StringToNodeInfoNetworkV2NetInterfaceSchema = z.record(
  z.string(),
  NodeInfoNetworkV2NetInterfaceSchema,
)

export type StringToNodeInfoNetworkV2NetInterfaceSchema = z.infer<
  typeof StringToNodeInfoNetworkV2NetInterfaceSchema
>

export const NodeStatusSchema = z.enum(['Pending', 'Trusted', 'Retired'])

export type NodeStatusSchema = z.infer<typeof NodeStatusSchema>

export const GetNodeNodeInfoSchema = z.object({
  last_written: Uint64Schema,
  node_data: JsonSchema,
  node_id: NodeIdSchema,
  node_to_node_tls_interface: NodeInfoNetworkV2NodeToNodeInterfaceSchema.exactOptional(),
  primary: BooleanSchema,
  rpc_interfaces: StringToNodeInfoNetworkV2NetInterfaceSchema,
  status: NodeStatusSchema,
})

export type GetNodeNodeInfoSchema = z.infer<typeof GetNodeNodeInfoSchema>

export const GetNodeNodeInfoArraySchema = z.array(GetNodeNodeInfoSchema)

export type GetNodeNodeInfoArraySchema = z.infer<typeof GetNodeNodeInfoArraySchema>

export const GetNodesOutSchema = z.object({ nodes: GetNodeNodeInfoArraySchema })

export type GetNodesOutSchema = z.infer<typeof GetNodesOutSchema>

export const QuoteSchema = z.object({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: StringSchema.exactOptional(),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: Base64stringSchema.exactOptional(),
})

export type QuoteSchema = z.infer<typeof QuoteSchema>

export const QuoteArraySchema = z.array(QuoteSchema)

export type QuoteArraySchema = z.infer<typeof QuoteArraySchema>

export const GetQuotesOutSchema = z.object({ quotes: QuoteArraySchema })

export type GetQuotesOutSchema = z.infer<typeof GetQuotesOutSchema>

export const GetServicePreviousIdentityOutSchema = z.object({
  previous_service_identity: PemSchema,
})

export type GetServicePreviousIdentityOutSchema = z.infer<
  typeof GetServicePreviousIdentityOutSchema
>

export const CcfNodeStartupStateSchema = z.enum([
  'Uninitialized',
  'Initialized',
  'Pending',
  'PartOfPublicNetwork',
  'PartOfNetwork',
  'ReadingPublicLedger',
  'ReadingPrivateLedger',
])

export type CcfNodeStartupStateSchema = z.infer<typeof CcfNodeStartupStateSchema>

export const GetStateOutSchema = z.object({
  last_recovered_seqno: Uint64Schema.exactOptional(),
  last_signed_seqno: Uint64Schema,
  node_id: NodeIdSchema,
  recovery_target_seqno: Uint64Schema.exactOptional(),
  startup_seqno: Uint64Schema,
  state: CcfNodeStartupStateSchema,
  stop_notice: BooleanSchema,
})

export type GetStateOutSchema = z.infer<typeof GetStateOutSchema>

export const TxStatusSchema = z.enum(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatusSchema = z.infer<typeof TxStatusSchema>

export const GetTxStatusOutSchema = z.object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOutSchema = z.infer<typeof GetTxStatusOutSchema>

export const GetVersionOutSchema = z.object({
  ccf_version: StringSchema,
  quickjs_version: StringSchema,
  unsafe: BooleanSchema,
})

export type GetVersionOutSchema = z.infer<typeof GetVersionOutSchema>

export const IdentityTypeSchema = z.enum(['CLASSICAL', 'PQ'])

export type IdentityTypeSchema = z.infer<typeof IdentityTypeSchema>

export const JWTRefreshMetricsSchema = z.object({
  attempts: Uint64Schema,
  failures: Uint64Schema,
  successes: Uint64Schema,
})

export type JWTRefreshMetricsSchema = z.infer<typeof JWTRefreshMetricsSchema>

export const JavaScriptMetricsSchema = z.object({
  bytecode_size: Uint64Schema,
  bytecode_used: BooleanSchema,
  max_cached_interpreters: Uint64Schema,
  max_execution_time: Uint64Schema,
  max_heap_size: Uint64Schema,
  max_stack_size: Uint64Schema,
})

export type JavaScriptMetricsSchema = z.infer<typeof JavaScriptMetricsSchema>

export const SessionMetricsErrorsSchema = z.object({
  parsing: Uint64Schema,
  request_header_too_large: Uint64Schema,
  request_payload_too_large: Uint64Schema,
  request_target_too_long: Uint64Schema,
})

export type SessionMetricsErrorsSchema = z.infer<typeof SessionMetricsErrorsSchema>

export const SessionMetricsPerInterfaceSchema = z.object({
  active: Uint64Schema,
  errors: SessionMetricsErrorsSchema,
  hard_cap: Uint64Schema,
  peak: Uint64Schema,
  soft_cap: Uint64Schema,
})

export type SessionMetricsPerInterfaceSchema = z.infer<typeof SessionMetricsPerInterfaceSchema>

export const StringToSessionMetricsPerInterfaceSchema = z.record(
  z.string(),
  SessionMetricsPerInterfaceSchema,
)

export type StringToSessionMetricsPerInterfaceSchema = z.infer<
  typeof StringToSessionMetricsPerInterfaceSchema
>

export const SessionMetricsSchema = z.object({
  active: Uint64Schema,
  interfaces: StringToSessionMetricsPerInterfaceSchema,
  peak: Uint64Schema,
})

export type SessionMetricsSchema = z.infer<typeof SessionMetricsSchema>

export const NodeMetricsSchema = z.object({ sessions: SessionMetricsSchema })

export type NodeMetricsSchema = z.infer<typeof NodeMetricsSchema>

export const SelfSignedNodeCertificateInfoSchema = z.object({ self_signed_certificate: PemSchema })

export type SelfSignedNodeCertificateInfoSchema = z.infer<
  typeof SelfSignedNodeCertificateInfoSchema
>

export const ServiceConfigurationSchema = z.object({
  consensus: ConsensusTypeSchema.exactOptional(),
  maximum_node_certificate_validity_days: Uint64Schema.exactOptional(),
  maximum_service_certificate_validity_days: Uint64Schema.exactOptional(),
  recent_cose_proposals_window_size: Uint64Schema.exactOptional(),
  reconfiguration_type: ReconfigurationTypeSchema.exactOptional(),
  recovery_threshold: Uint64Schema,
})

export type ServiceConfigurationSchema = z.infer<typeof ServiceConfigurationSchema>

export const StringToConsensusNodeConfigSchema = z.record(z.string(), ConsensusNodeConfigSchema)

export type StringToConsensusNodeConfigSchema = z.infer<typeof StringToConsensusNodeConfigSchema>
