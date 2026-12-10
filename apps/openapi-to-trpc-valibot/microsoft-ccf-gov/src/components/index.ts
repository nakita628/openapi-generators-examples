import * as v from 'valibot'

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const StringArraySchema = v.array(StringSchema)

export type StringArraySchema = v.InferOutput<typeof StringArraySchema>

export const BasicJoinPolicySchema = v.object({ measurements: StringArraySchema })

export type BasicJoinPolicySchema = v.InferOutput<typeof BasicJoinPolicySchema>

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

export const CoseSchema = v.file()

export type CoseSchema = v.InferOutput<typeof CoseSchema>

export const MemberIdSchema = v.pipe(
  v.string(),
  v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  v.maxCodePoints(3552),
)

export type MemberIdSchema = v.InferOutput<typeof MemberIdSchema>

export const EncryptedRecoveryShareSchema = v.object({
  encryptedShare: StringSchema,
  memberId: MemberIdSchema,
})

export type EncryptedRecoveryShareSchema = v.InferOutput<typeof EncryptedRecoveryShareSchema>

export const FailureSchema = v.object({ reason: StringSchema, trace: v.optional(StringSchema) })

export type FailureSchema = v.InferOutput<typeof FailureSchema>

export const TransactionIdSchema = v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+$/))

export type TransactionIdSchema = v.InferOutput<typeof TransactionIdSchema>

export const TransactionIdArraySchema = v.array(TransactionIdSchema)

export type TransactionIdArraySchema = v.InferOutput<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = v.object({
  transaction_id: TransactionIdSchema,
  view_history: v.optional(TransactionIdArraySchema),
})

export type GetCommitOutSchema = v.InferOutput<typeof GetCommitOutSchema>

export const TxStatusSchema = v.picklist(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatusSchema = v.InferOutput<typeof TxStatusSchema>

export const GetTxStatusOutSchema = v.object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOutSchema = v.InferOutput<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = v.picklist(['CLASSICAL', 'PQ'])

export type IdentityTypeSchema = v.InferOutput<typeof IdentityTypeSchema>

export const JavascriptSchema = v.string()

export type JavascriptSchema = v.InferOutput<typeof JavascriptSchema>

export const JsonSchema = v.any()

export type JsonSchema = v.InferOutput<typeof JsonSchema>

export const JavascriptAppSchema = v.object({ endpoints: JsonSchema })

export type JavascriptAppSchema = v.InferOutput<typeof JavascriptAppSchema>

export const JavascriptAppCaseSchema = v.literal('original')

export type JavascriptAppCaseSchema = v.InferOutput<typeof JavascriptAppCaseSchema>

export const JavascriptModuleSchema = v.object({ moduleName: StringSchema })

export type JavascriptModuleSchema = v.InferOutput<typeof JavascriptModuleSchema>

export const JavascriptModuleArraySchema = v.array(JavascriptModuleSchema)

export type JavascriptModuleArraySchema = v.InferOutput<typeof JavascriptModuleArraySchema>

export const JavascriptModulesSchema = v.object({ value: JavascriptModuleArraySchema })

export type JavascriptModulesSchema = v.InferOutput<typeof JavascriptModulesSchema>

export const StringToStringSchema = v.record(v.string(), StringSchema)

export type StringToStringSchema = v.InferOutput<typeof StringToStringSchema>

export const Uint32Schema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))

export type Uint32Schema = v.InferOutput<typeof Uint32Schema>

export const TcbVersionPolicySchema = v.partial(
  v.object({
    boot_loader: Uint32Schema,
    fmc: Uint32Schema,
    hexstring: StringSchema,
    microcode: Uint32Schema,
    snp: Uint32Schema,
    tee: Uint32Schema,
  }),
)

export type TcbVersionPolicySchema = v.InferOutput<typeof TcbVersionPolicySchema>

export const StringToTcbVersionPolicySchema = v.record(v.string(), TcbVersionPolicySchema)

export type StringToTcbVersionPolicySchema = v.InferOutput<typeof StringToTcbVersionPolicySchema>

export const UVMEndorsementsDataSchema = v.object({ svn: StringSchema })

export type UVMEndorsementsDataSchema = v.InferOutput<typeof UVMEndorsementsDataSchema>

export const StringToUVMEndorsementsDataSchema = v.record(v.string(), UVMEndorsementsDataSchema)

export type StringToUVMEndorsementsDataSchema = v.InferOutput<
  typeof StringToUVMEndorsementsDataSchema
>

export const StringToStringToUVMEndorsementsDataSchema = v.record(
  v.string(),
  StringToUVMEndorsementsDataSchema,
)

export type StringToStringToUVMEndorsementsDataSchema = v.InferOutput<
  typeof StringToStringToUVMEndorsementsDataSchema
>

export const SnpJoinPolicySchema = v.object({
  hostData: StringToStringSchema,
  measurements: StringArraySchema,
  tcbVersions: StringToTcbVersionPolicySchema,
  uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
})

export type SnpJoinPolicySchema = v.InferOutput<typeof SnpJoinPolicySchema>

export const VirtualJoinPolicySchema = v.object({
  hostData: StringArraySchema,
  measurements: StringArraySchema,
})

export type VirtualJoinPolicySchema = v.InferOutput<typeof VirtualJoinPolicySchema>

export const JoinPolicySchema = v.object({
  sgx: BasicJoinPolicySchema,
  snp: SnpJoinPolicySchema,
  virtual: VirtualJoinPolicySchema,
})

export type JoinPolicySchema = v.InferOutput<typeof JoinPolicySchema>

export const JwkSchema = v.object({
  constraint: JsonSchema,
  issuer: StringSchema,
  publicKey: StringSchema,
})

export type JwkSchema = v.InferOutput<typeof JwkSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const JwtIssuerSchema = v.object({
  autoRefresh: BooleanSchema,
  caCertBundleName: v.optional(StringSchema),
})

export type JwtIssuerSchema = v.InferOutput<typeof JwtIssuerSchema>

export const StringToJwtIssuerSchema = v.record(v.string(), JwtIssuerSchema)

export type StringToJwtIssuerSchema = v.InferOutput<typeof StringToJwtIssuerSchema>

export const JwkArraySchema = v.array(JwkSchema)

export type JwkArraySchema = v.InferOutput<typeof JwkArraySchema>

export const StringToJwkArraySchema = v.record(v.string(), JwkArraySchema)

export type StringToJwkArraySchema = v.InferOutput<typeof StringToJwkArraySchema>

export const JwkInfoSchema = v.object({
  caCertBundles: StringToStringSchema,
  issuers: StringToJwtIssuerSchema,
  keys: StringToJwkArraySchema,
})

export type JwkInfoSchema = v.InferOutput<typeof JwkInfoSchema>

export const MemberRecoveryRoleSchema = v.picklist(['NonParticipant', 'Participant', 'Owner'])

export type MemberRecoveryRoleSchema = v.InferOutput<typeof MemberRecoveryRoleSchema>

export const MemberStatusSchema = v.picklist(['Accepted', 'Active'])

export type MemberStatusSchema = v.InferOutput<typeof MemberStatusSchema>

export const MemberSchema = v.object({
  certificate: v.optional(StringSchema),
  memberData: JsonSchema,
  memberId: MemberIdSchema,
  publicEncryptionKey: v.optional(StringSchema),
  recoveryRole: MemberRecoveryRoleSchema,
  status: MemberStatusSchema,
})

export type MemberSchema = v.InferOutput<typeof MemberSchema>

export const MemberIdArraySchema = v.array(MemberIdSchema)

export type MemberIdArraySchema = v.InferOutput<typeof MemberIdArraySchema>

export const MemberIdToFailureSchema = v.record(v.string(), FailureSchema)

export type MemberIdToFailureSchema = v.InferOutput<typeof MemberIdToFailureSchema>

export const MemberIdToBooleanSchema = v.record(v.string(), BooleanSchema)

export type MemberIdToBooleanSchema = v.InferOutput<typeof MemberIdToBooleanSchema>

export const MemberArraySchema = v.array(MemberSchema)

export type MemberArraySchema = v.InferOutput<typeof MemberArraySchema>

export const MembersSchema = v.object({ value: MemberArraySchema })

export type MembersSchema = v.InferOutput<typeof MembersSchema>

export const NetworkInterfaceSchema = v.object({
  protocol: v.optional(StringSchema),
  publishedAddress: StringSchema,
})

export type NetworkInterfaceSchema = v.InferOutput<typeof NetworkInterfaceSchema>

export const NodeIdSchema = v.pipe(
  v.string(),
  v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  v.maxCodePoints(3552),
)

export type NodeIdSchema = v.InferOutput<typeof NodeIdSchema>

export const StringToNetworkInterfaceSchema = v.record(v.string(), NetworkInterfaceSchema)

export type StringToNetworkInterfaceSchema = v.InferOutput<typeof StringToNetworkInterfaceSchema>

export const NodeStatusSchema = v.picklist(['Pending', 'Trusted', 'Retired'])

export type NodeStatusSchema = v.InferOutput<typeof NodeStatusSchema>

export const NodeSchema = v.object({
  certificate: v.optional(StringSchema),
  nodeData: JsonSchema,
  nodeId: NodeIdSchema,
  quoteInfo: JsonSchema,
  retiredCommitted: BooleanSchema,
  rpcInterfaces: StringToNetworkInterfaceSchema,
  status: NodeStatusSchema,
})

export type NodeSchema = v.InferOutput<typeof NodeSchema>

export const NodeArraySchema = v.array(NodeSchema)

export type NodeArraySchema = v.InferOutput<typeof NodeArraySchema>

export const NodesSchema = v.object({ value: NodeArraySchema })

export type NodesSchema = v.InferOutput<typeof NodesSchema>

export const Uint64Schema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(18446744073709552000),
)

export type Uint64Schema = v.InferOutput<typeof Uint64Schema>

export const ProposalStateSchema = v.picklist([
  'Open',
  'Accepted',
  'Withdrawn',
  'Rejected',
  'Failed',
  'Dropped',
])

export type ProposalStateSchema = v.InferOutput<typeof ProposalStateSchema>

export const ProposalSchema = v.object({
  ballotCount: Uint64Schema,
  ballotSubmitters: MemberIdArraySchema,
  failure: v.optional(FailureSchema),
  finalVotes: v.optional(MemberIdToBooleanSchema),
  proposalId: StringSchema,
  proposalState: ProposalStateSchema,
  proposerId: MemberIdSchema,
  voteFailures: v.optional(MemberIdToFailureSchema),
})

export type ProposalSchema = v.InferOutput<typeof ProposalSchema>

export const ProposalArraySchema = v.array(ProposalSchema)

export type ProposalArraySchema = v.InferOutput<typeof ProposalArraySchema>

export const ProposalListSchema = v.object({ value: ProposalArraySchema })

export type ProposalListSchema = v.InferOutput<typeof ProposalListSchema>

export const RecoveryResponseSchema = v.object({
  fullKeySubmitted: BooleanSchema,
  message: StringSchema,
  recoveryThreshold: Uint64Schema,
  submittedCount: Uint64Schema,
})

export type RecoveryResponseSchema = v.InferOutput<typeof RecoveryResponseSchema>

export const ServiceConfigurationSchema = v.object({
  maximumNodeCertificateValidityDays: Uint64Schema,
  maximumServiceCertificateValidityDays: Uint64Schema,
  recentCoseProposalsWindowSize: Uint64Schema,
  recoveryThreshold: Uint64Schema,
})

export type ServiceConfigurationSchema = v.InferOutput<typeof ServiceConfigurationSchema>

export const ServiceStatusSchema = v.picklist([
  'Opening',
  'Open',
  'WaitingForRecoveryShares',
  'Recovering',
])

export type ServiceStatusSchema = v.InferOutput<typeof ServiceStatusSchema>

export const ServiceInfoSchema = v.object({
  certificate: StringSchema,
  configuration: v.optional(ServiceConfigurationSchema),
  creationTransactionId: v.optional(TransactionIdSchema),
  pqCertificate: v.optional(StringSchema),
  previousServiceCreationTransactionId: v.optional(TransactionIdSchema),
  recoveryCount: Uint64Schema,
  serviceData: JsonSchema,
  status: ServiceStatusSchema,
})

export type ServiceInfoSchema = v.InferOutput<typeof ServiceInfoSchema>

export const StateDigestSchema = v.object({ memberId: MemberIdSchema, stateDigest: StringSchema })

export type StateDigestSchema = v.InferOutput<typeof StateDigestSchema>

export const TransactionSchema = v.object({
  status: TxStatusSchema,
  transactionId: TransactionIdSchema,
})

export type TransactionSchema = v.InferOutput<typeof TransactionSchema>

export const UserIdSchema = v.pipe(
  v.string(),
  v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  v.maxCodePoints(3552),
)

export type UserIdSchema = v.InferOutput<typeof UserIdSchema>

export const UserSchema = v.object({
  certificate: v.optional(StringSchema),
  userData: JsonSchema,
  userId: UserIdSchema,
})

export type UserSchema = v.InferOutput<typeof UserSchema>

export const UserArraySchema = v.array(UserSchema)

export type UserArraySchema = v.InferOutput<typeof UserArraySchema>

export const UsersSchema = v.object({ value: UserArraySchema })

export type UsersSchema = v.InferOutput<typeof UsersSchema>
