import { Schema } from 'effect'

export const StringSchema = Schema.String

export type StringSchema = Schema.Schema.Type<typeof StringSchema>

export const StringArraySchema = Schema.Array(StringSchema)

export type StringArraySchema = Schema.Schema.Type<typeof StringArraySchema>

export const BasicJoinPolicySchema = Schema.Struct({ measurements: StringArraySchema })

export type BasicJoinPolicySchema = Schema.Schema.Type<typeof BasicJoinPolicySchema>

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

export const CoseSchema = Schema.instanceOf(File)

export type CoseSchema = Schema.Schema.Type<typeof CoseSchema>

export const MemberIdSchema = Schema.String.check(
  Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  Schema.makeFilter((input) => [...input].length <= 3552, {
    expected: 'a string of at most 3552 characters',
  }),
)

export type MemberIdSchema = Schema.Schema.Type<typeof MemberIdSchema>

export const EncryptedRecoveryShareSchema = Schema.Struct({
  encryptedShare: StringSchema,
  memberId: MemberIdSchema,
})

export type EncryptedRecoveryShareSchema = Schema.Schema.Type<typeof EncryptedRecoveryShareSchema>

export const FailureSchema = Schema.Struct({
  reason: StringSchema,
  trace: Schema.optionalKey(StringSchema),
})

export type FailureSchema = Schema.Schema.Type<typeof FailureSchema>

export const TransactionIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+$/))

export type TransactionIdSchema = Schema.Schema.Type<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Schema.Array(TransactionIdSchema)

export type TransactionIdArraySchema = Schema.Schema.Type<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Schema.Struct({
  transaction_id: TransactionIdSchema,
  view_history: Schema.optionalKey(TransactionIdArraySchema),
})

export type GetCommitOutSchema = Schema.Schema.Type<typeof GetCommitOutSchema>

export const TxStatusSchema = Schema.Literals(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatusSchema = Schema.Schema.Type<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Schema.Struct({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOutSchema = Schema.Schema.Type<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = Schema.Literals(['CLASSICAL', 'PQ'])

export type IdentityTypeSchema = Schema.Schema.Type<typeof IdentityTypeSchema>

export const JavascriptSchema = Schema.String

export type JavascriptSchema = Schema.Schema.Type<typeof JavascriptSchema>

export const JsonSchema = Schema.Unknown

export type JsonSchema = Schema.Schema.Type<typeof JsonSchema>

export const JavascriptAppSchema = Schema.Struct({ endpoints: JsonSchema })

export type JavascriptAppSchema = Schema.Schema.Type<typeof JavascriptAppSchema>

export const JavascriptAppCaseSchema = Schema.Literal('original')

export type JavascriptAppCaseSchema = Schema.Schema.Type<typeof JavascriptAppCaseSchema>

export const JavascriptModuleSchema = Schema.Struct({ moduleName: StringSchema })

export type JavascriptModuleSchema = Schema.Schema.Type<typeof JavascriptModuleSchema>

export const JavascriptModuleArraySchema = Schema.Array(JavascriptModuleSchema)

export type JavascriptModuleArraySchema = Schema.Schema.Type<typeof JavascriptModuleArraySchema>

export const JavascriptModulesSchema = Schema.Struct({ value: JavascriptModuleArraySchema })

export type JavascriptModulesSchema = Schema.Schema.Type<typeof JavascriptModulesSchema>

export const StringToStringSchema = Schema.Record(Schema.String, StringSchema)

export type StringToStringSchema = Schema.Schema.Type<typeof StringToStringSchema>

export const Uint32Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(4294967295),
)

export type Uint32Schema = Schema.Schema.Type<typeof Uint32Schema>

export const TcbVersionPolicySchema = Schema.Struct({
  boot_loader: Schema.optionalKey(Uint32Schema),
  fmc: Schema.optionalKey(Uint32Schema),
  hexstring: Schema.optionalKey(StringSchema),
  microcode: Schema.optionalKey(Uint32Schema),
  snp: Schema.optionalKey(Uint32Schema),
  tee: Schema.optionalKey(Uint32Schema),
})

export type TcbVersionPolicySchema = Schema.Schema.Type<typeof TcbVersionPolicySchema>

export const StringToTcbVersionPolicySchema = Schema.Record(Schema.String, TcbVersionPolicySchema)

export type StringToTcbVersionPolicySchema = Schema.Schema.Type<
  typeof StringToTcbVersionPolicySchema
>

export const UVMEndorsementsDataSchema = Schema.Struct({ svn: StringSchema })

export type UVMEndorsementsDataSchema = Schema.Schema.Type<typeof UVMEndorsementsDataSchema>

export const StringToUVMEndorsementsDataSchema = Schema.Record(
  Schema.String,
  UVMEndorsementsDataSchema,
)

export type StringToUVMEndorsementsDataSchema = Schema.Schema.Type<
  typeof StringToUVMEndorsementsDataSchema
>

export const StringToStringToUVMEndorsementsDataSchema = Schema.Record(
  Schema.String,
  StringToUVMEndorsementsDataSchema,
)

export type StringToStringToUVMEndorsementsDataSchema = Schema.Schema.Type<
  typeof StringToStringToUVMEndorsementsDataSchema
>

export const SnpJoinPolicySchema = Schema.Struct({
  hostData: StringToStringSchema,
  measurements: StringArraySchema,
  tcbVersions: StringToTcbVersionPolicySchema,
  uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
})

export type SnpJoinPolicySchema = Schema.Schema.Type<typeof SnpJoinPolicySchema>

export const VirtualJoinPolicySchema = Schema.Struct({
  hostData: StringArraySchema,
  measurements: StringArraySchema,
})

export type VirtualJoinPolicySchema = Schema.Schema.Type<typeof VirtualJoinPolicySchema>

export const JoinPolicySchema = Schema.Struct({
  sgx: BasicJoinPolicySchema,
  snp: SnpJoinPolicySchema,
  virtual: VirtualJoinPolicySchema,
})

export type JoinPolicySchema = Schema.Schema.Type<typeof JoinPolicySchema>

export const JwkSchema = Schema.Struct({
  constraint: JsonSchema,
  issuer: StringSchema,
  publicKey: StringSchema,
})

export type JwkSchema = Schema.Schema.Type<typeof JwkSchema>

export const BooleanSchema = Schema.Boolean

export type BooleanSchema = Schema.Schema.Type<typeof BooleanSchema>

export const JwtIssuerSchema = Schema.Struct({
  autoRefresh: BooleanSchema,
  caCertBundleName: Schema.optionalKey(StringSchema),
})

export type JwtIssuerSchema = Schema.Schema.Type<typeof JwtIssuerSchema>

export const StringToJwtIssuerSchema = Schema.Record(Schema.String, JwtIssuerSchema)

export type StringToJwtIssuerSchema = Schema.Schema.Type<typeof StringToJwtIssuerSchema>

export const JwkArraySchema = Schema.Array(JwkSchema)

export type JwkArraySchema = Schema.Schema.Type<typeof JwkArraySchema>

export const StringToJwkArraySchema = Schema.Record(Schema.String, JwkArraySchema)

export type StringToJwkArraySchema = Schema.Schema.Type<typeof StringToJwkArraySchema>

export const JwkInfoSchema = Schema.Struct({
  caCertBundles: StringToStringSchema,
  issuers: StringToJwtIssuerSchema,
  keys: StringToJwkArraySchema,
})

export type JwkInfoSchema = Schema.Schema.Type<typeof JwkInfoSchema>

export const MemberRecoveryRoleSchema = Schema.Literals(['NonParticipant', 'Participant', 'Owner'])

export type MemberRecoveryRoleSchema = Schema.Schema.Type<typeof MemberRecoveryRoleSchema>

export const MemberStatusSchema = Schema.Literals(['Accepted', 'Active'])

export type MemberStatusSchema = Schema.Schema.Type<typeof MemberStatusSchema>

export const MemberSchema = Schema.Struct({
  certificate: Schema.optionalKey(StringSchema),
  memberData: JsonSchema,
  memberId: MemberIdSchema,
  publicEncryptionKey: Schema.optionalKey(StringSchema),
  recoveryRole: MemberRecoveryRoleSchema,
  status: MemberStatusSchema,
})

export type MemberSchema = Schema.Schema.Type<typeof MemberSchema>

export const MemberIdArraySchema = Schema.Array(MemberIdSchema)

export type MemberIdArraySchema = Schema.Schema.Type<typeof MemberIdArraySchema>

export const MemberIdToFailureSchema = Schema.Record(Schema.String, FailureSchema)

export type MemberIdToFailureSchema = Schema.Schema.Type<typeof MemberIdToFailureSchema>

export const MemberIdToBooleanSchema = Schema.Record(Schema.String, BooleanSchema)

export type MemberIdToBooleanSchema = Schema.Schema.Type<typeof MemberIdToBooleanSchema>

export const MemberArraySchema = Schema.Array(MemberSchema)

export type MemberArraySchema = Schema.Schema.Type<typeof MemberArraySchema>

export const MembersSchema = Schema.Struct({ value: MemberArraySchema })

export type MembersSchema = Schema.Schema.Type<typeof MembersSchema>

export const NetworkInterfaceSchema = Schema.Struct({
  protocol: Schema.optionalKey(StringSchema),
  publishedAddress: StringSchema,
})

export type NetworkInterfaceSchema = Schema.Schema.Type<typeof NetworkInterfaceSchema>

export const NodeIdSchema = Schema.String.check(
  Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  Schema.makeFilter((input) => [...input].length <= 3552, {
    expected: 'a string of at most 3552 characters',
  }),
)

export type NodeIdSchema = Schema.Schema.Type<typeof NodeIdSchema>

export const StringToNetworkInterfaceSchema = Schema.Record(Schema.String, NetworkInterfaceSchema)

export type StringToNetworkInterfaceSchema = Schema.Schema.Type<
  typeof StringToNetworkInterfaceSchema
>

export const NodeStatusSchema = Schema.Literals(['Pending', 'Trusted', 'Retired'])

export type NodeStatusSchema = Schema.Schema.Type<typeof NodeStatusSchema>

export const NodeSchema = Schema.Struct({
  certificate: Schema.optionalKey(StringSchema),
  nodeData: JsonSchema,
  nodeId: NodeIdSchema,
  quoteInfo: JsonSchema,
  retiredCommitted: BooleanSchema,
  rpcInterfaces: StringToNetworkInterfaceSchema,
  status: NodeStatusSchema,
})

export type NodeSchema = Schema.Schema.Type<typeof NodeSchema>

export const NodeArraySchema = Schema.Array(NodeSchema)

export type NodeArraySchema = Schema.Schema.Type<typeof NodeArraySchema>

export const NodesSchema = Schema.Struct({ value: NodeArraySchema })

export type NodesSchema = Schema.Schema.Type<typeof NodesSchema>

export const Uint64Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(18446744073709552000),
)

export type Uint64Schema = Schema.Schema.Type<typeof Uint64Schema>

export const ProposalStateSchema = Schema.Literals([
  'Open',
  'Accepted',
  'Withdrawn',
  'Rejected',
  'Failed',
  'Dropped',
])

export type ProposalStateSchema = Schema.Schema.Type<typeof ProposalStateSchema>

export const ProposalSchema = Schema.Struct({
  ballotCount: Uint64Schema,
  ballotSubmitters: MemberIdArraySchema,
  failure: Schema.optionalKey(FailureSchema),
  finalVotes: Schema.optionalKey(MemberIdToBooleanSchema),
  proposalId: StringSchema,
  proposalState: ProposalStateSchema,
  proposerId: MemberIdSchema,
  voteFailures: Schema.optionalKey(MemberIdToFailureSchema),
})

export type ProposalSchema = Schema.Schema.Type<typeof ProposalSchema>

export const ProposalArraySchema = Schema.Array(ProposalSchema)

export type ProposalArraySchema = Schema.Schema.Type<typeof ProposalArraySchema>

export const ProposalListSchema = Schema.Struct({ value: ProposalArraySchema })

export type ProposalListSchema = Schema.Schema.Type<typeof ProposalListSchema>

export const RecoveryResponseSchema = Schema.Struct({
  fullKeySubmitted: BooleanSchema,
  message: StringSchema,
  recoveryThreshold: Uint64Schema,
  submittedCount: Uint64Schema,
})

export type RecoveryResponseSchema = Schema.Schema.Type<typeof RecoveryResponseSchema>

export const ServiceConfigurationSchema = Schema.Struct({
  maximumNodeCertificateValidityDays: Uint64Schema,
  maximumServiceCertificateValidityDays: Uint64Schema,
  recentCoseProposalsWindowSize: Uint64Schema,
  recoveryThreshold: Uint64Schema,
})

export type ServiceConfigurationSchema = Schema.Schema.Type<typeof ServiceConfigurationSchema>

export const ServiceStatusSchema = Schema.Literals([
  'Opening',
  'Open',
  'WaitingForRecoveryShares',
  'Recovering',
])

export type ServiceStatusSchema = Schema.Schema.Type<typeof ServiceStatusSchema>

export const ServiceInfoSchema = Schema.Struct({
  certificate: StringSchema,
  configuration: Schema.optionalKey(ServiceConfigurationSchema),
  creationTransactionId: Schema.optionalKey(TransactionIdSchema),
  pqCertificate: Schema.optionalKey(StringSchema),
  previousServiceCreationTransactionId: Schema.optionalKey(TransactionIdSchema),
  recoveryCount: Uint64Schema,
  serviceData: JsonSchema,
  status: ServiceStatusSchema,
})

export type ServiceInfoSchema = Schema.Schema.Type<typeof ServiceInfoSchema>

export const StateDigestSchema = Schema.Struct({
  memberId: MemberIdSchema,
  stateDigest: StringSchema,
})

export type StateDigestSchema = Schema.Schema.Type<typeof StateDigestSchema>

export const TransactionSchema = Schema.Struct({
  status: TxStatusSchema,
  transactionId: TransactionIdSchema,
})

export type TransactionSchema = Schema.Schema.Type<typeof TransactionSchema>

export const UserIdSchema = Schema.String.check(
  Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  Schema.makeFilter((input) => [...input].length <= 3552, {
    expected: 'a string of at most 3552 characters',
  }),
)

export type UserIdSchema = Schema.Schema.Type<typeof UserIdSchema>

export const UserSchema = Schema.Struct({
  certificate: Schema.optionalKey(StringSchema),
  userData: JsonSchema,
  userId: UserIdSchema,
})

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const UserArraySchema = Schema.Array(UserSchema)

export type UserArraySchema = Schema.Schema.Type<typeof UserArraySchema>

export const UsersSchema = Schema.Struct({ value: UserArraySchema })

export type UsersSchema = Schema.Schema.Type<typeof UsersSchema>
