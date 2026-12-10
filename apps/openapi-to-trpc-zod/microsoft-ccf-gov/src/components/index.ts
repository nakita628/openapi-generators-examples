import * as z from 'zod'

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const StringArraySchema = z.array(StringSchema)

export type StringArraySchema = z.infer<typeof StringArraySchema>

export const BasicJoinPolicySchema = z.object({ measurements: StringArraySchema })

export type BasicJoinPolicySchema = z.infer<typeof BasicJoinPolicySchema>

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

export const CoseSchema = z.file()

export type CoseSchema = z.infer<typeof CoseSchema>

export const MemberIdSchema = z
  .string()
  .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .max(3552)

export type MemberIdSchema = z.infer<typeof MemberIdSchema>

export const EncryptedRecoveryShareSchema = z.object({
  encryptedShare: StringSchema,
  memberId: MemberIdSchema,
})

export type EncryptedRecoveryShareSchema = z.infer<typeof EncryptedRecoveryShareSchema>

export const FailureSchema = z.object({ reason: StringSchema, trace: StringSchema.exactOptional() })

export type FailureSchema = z.infer<typeof FailureSchema>

export const TransactionIdSchema = z.string().regex(/^[0-9]+\.[0-9]+$/)

export type TransactionIdSchema = z.infer<typeof TransactionIdSchema>

export const TransactionIdArraySchema = z.array(TransactionIdSchema)

export type TransactionIdArraySchema = z.infer<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = z.object({
  transaction_id: TransactionIdSchema,
  view_history: TransactionIdArraySchema.exactOptional(),
})

export type GetCommitOutSchema = z.infer<typeof GetCommitOutSchema>

export const TxStatusSchema = z.enum(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatusSchema = z.infer<typeof TxStatusSchema>

export const GetTxStatusOutSchema = z.object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOutSchema = z.infer<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = z.enum(['CLASSICAL', 'PQ'])

export type IdentityTypeSchema = z.infer<typeof IdentityTypeSchema>

export const JavascriptSchema = z.string()

export type JavascriptSchema = z.infer<typeof JavascriptSchema>

export const JsonSchema = z.any()

export type JsonSchema = z.infer<typeof JsonSchema>

export const JavascriptAppSchema = z.object({ endpoints: JsonSchema })

export type JavascriptAppSchema = z.infer<typeof JavascriptAppSchema>

export const JavascriptAppCaseSchema = z.literal('original')

export type JavascriptAppCaseSchema = z.infer<typeof JavascriptAppCaseSchema>

export const JavascriptModuleSchema = z.object({ moduleName: StringSchema })

export type JavascriptModuleSchema = z.infer<typeof JavascriptModuleSchema>

export const JavascriptModuleArraySchema = z.array(JavascriptModuleSchema)

export type JavascriptModuleArraySchema = z.infer<typeof JavascriptModuleArraySchema>

export const JavascriptModulesSchema = z.object({ value: JavascriptModuleArraySchema })

export type JavascriptModulesSchema = z.infer<typeof JavascriptModulesSchema>

export const StringToStringSchema = z.record(z.string(), StringSchema)

export type StringToStringSchema = z.infer<typeof StringToStringSchema>

export const Uint32Schema = z.int().min(0).max(4294967295)

export type Uint32Schema = z.infer<typeof Uint32Schema>

export const TcbVersionPolicySchema = z.object({
  boot_loader: Uint32Schema.exactOptional(),
  fmc: Uint32Schema.exactOptional(),
  hexstring: StringSchema.exactOptional(),
  microcode: Uint32Schema.exactOptional(),
  snp: Uint32Schema.exactOptional(),
  tee: Uint32Schema.exactOptional(),
})

export type TcbVersionPolicySchema = z.infer<typeof TcbVersionPolicySchema>

export const StringToTcbVersionPolicySchema = z.record(z.string(), TcbVersionPolicySchema)

export type StringToTcbVersionPolicySchema = z.infer<typeof StringToTcbVersionPolicySchema>

export const UVMEndorsementsDataSchema = z.object({ svn: StringSchema })

export type UVMEndorsementsDataSchema = z.infer<typeof UVMEndorsementsDataSchema>

export const StringToUVMEndorsementsDataSchema = z.record(z.string(), UVMEndorsementsDataSchema)

export type StringToUVMEndorsementsDataSchema = z.infer<typeof StringToUVMEndorsementsDataSchema>

export const StringToStringToUVMEndorsementsDataSchema = z.record(
  z.string(),
  StringToUVMEndorsementsDataSchema,
)

export type StringToStringToUVMEndorsementsDataSchema = z.infer<
  typeof StringToStringToUVMEndorsementsDataSchema
>

export const SnpJoinPolicySchema = z.object({
  hostData: StringToStringSchema,
  measurements: StringArraySchema,
  tcbVersions: StringToTcbVersionPolicySchema,
  uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
})

export type SnpJoinPolicySchema = z.infer<typeof SnpJoinPolicySchema>

export const VirtualJoinPolicySchema = z.object({
  hostData: StringArraySchema,
  measurements: StringArraySchema,
})

export type VirtualJoinPolicySchema = z.infer<typeof VirtualJoinPolicySchema>

export const JoinPolicySchema = z.object({
  sgx: BasicJoinPolicySchema,
  snp: SnpJoinPolicySchema,
  virtual: VirtualJoinPolicySchema,
})

export type JoinPolicySchema = z.infer<typeof JoinPolicySchema>

export const JwkSchema = z.object({
  constraint: JsonSchema,
  issuer: StringSchema,
  publicKey: StringSchema,
})

export type JwkSchema = z.infer<typeof JwkSchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const JwtIssuerSchema = z.object({
  autoRefresh: BooleanSchema,
  caCertBundleName: StringSchema.exactOptional(),
})

export type JwtIssuerSchema = z.infer<typeof JwtIssuerSchema>

export const StringToJwtIssuerSchema = z.record(z.string(), JwtIssuerSchema)

export type StringToJwtIssuerSchema = z.infer<typeof StringToJwtIssuerSchema>

export const JwkArraySchema = z.array(JwkSchema)

export type JwkArraySchema = z.infer<typeof JwkArraySchema>

export const StringToJwkArraySchema = z.record(z.string(), JwkArraySchema)

export type StringToJwkArraySchema = z.infer<typeof StringToJwkArraySchema>

export const JwkInfoSchema = z.object({
  caCertBundles: StringToStringSchema,
  issuers: StringToJwtIssuerSchema,
  keys: StringToJwkArraySchema,
})

export type JwkInfoSchema = z.infer<typeof JwkInfoSchema>

export const MemberRecoveryRoleSchema = z.enum(['NonParticipant', 'Participant', 'Owner'])

export type MemberRecoveryRoleSchema = z.infer<typeof MemberRecoveryRoleSchema>

export const MemberStatusSchema = z.enum(['Accepted', 'Active'])

export type MemberStatusSchema = z.infer<typeof MemberStatusSchema>

export const MemberSchema = z.object({
  certificate: StringSchema.exactOptional(),
  memberData: JsonSchema,
  memberId: MemberIdSchema,
  publicEncryptionKey: StringSchema.exactOptional(),
  recoveryRole: MemberRecoveryRoleSchema,
  status: MemberStatusSchema,
})

export type MemberSchema = z.infer<typeof MemberSchema>

export const MemberIdArraySchema = z.array(MemberIdSchema)

export type MemberIdArraySchema = z.infer<typeof MemberIdArraySchema>

export const MemberIdToFailureSchema = z.record(z.string(), FailureSchema)

export type MemberIdToFailureSchema = z.infer<typeof MemberIdToFailureSchema>

export const MemberIdToBooleanSchema = z.record(z.string(), BooleanSchema)

export type MemberIdToBooleanSchema = z.infer<typeof MemberIdToBooleanSchema>

export const MemberArraySchema = z.array(MemberSchema)

export type MemberArraySchema = z.infer<typeof MemberArraySchema>

export const MembersSchema = z.object({ value: MemberArraySchema })

export type MembersSchema = z.infer<typeof MembersSchema>

export const NetworkInterfaceSchema = z.object({
  protocol: StringSchema.exactOptional(),
  publishedAddress: StringSchema,
})

export type NetworkInterfaceSchema = z.infer<typeof NetworkInterfaceSchema>

export const NodeIdSchema = z
  .string()
  .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .max(3552)

export type NodeIdSchema = z.infer<typeof NodeIdSchema>

export const StringToNetworkInterfaceSchema = z.record(z.string(), NetworkInterfaceSchema)

export type StringToNetworkInterfaceSchema = z.infer<typeof StringToNetworkInterfaceSchema>

export const NodeStatusSchema = z.enum(['Pending', 'Trusted', 'Retired'])

export type NodeStatusSchema = z.infer<typeof NodeStatusSchema>

export const NodeSchema = z.object({
  certificate: StringSchema.exactOptional(),
  nodeData: JsonSchema,
  nodeId: NodeIdSchema,
  quoteInfo: JsonSchema,
  retiredCommitted: BooleanSchema,
  rpcInterfaces: StringToNetworkInterfaceSchema,
  status: NodeStatusSchema,
})

export type NodeSchema = z.infer<typeof NodeSchema>

export const NodeArraySchema = z.array(NodeSchema)

export type NodeArraySchema = z.infer<typeof NodeArraySchema>

export const NodesSchema = z.object({ value: NodeArraySchema })

export type NodesSchema = z.infer<typeof NodesSchema>

export const Uint64Schema = z.int().min(0).max(18446744073709552000)

export type Uint64Schema = z.infer<typeof Uint64Schema>

export const ProposalStateSchema = z.enum([
  'Open',
  'Accepted',
  'Withdrawn',
  'Rejected',
  'Failed',
  'Dropped',
])

export type ProposalStateSchema = z.infer<typeof ProposalStateSchema>

export const ProposalSchema = z.object({
  ballotCount: Uint64Schema,
  ballotSubmitters: MemberIdArraySchema,
  failure: FailureSchema.exactOptional(),
  finalVotes: MemberIdToBooleanSchema.exactOptional(),
  proposalId: StringSchema,
  proposalState: ProposalStateSchema,
  proposerId: MemberIdSchema,
  voteFailures: MemberIdToFailureSchema.exactOptional(),
})

export type ProposalSchema = z.infer<typeof ProposalSchema>

export const ProposalArraySchema = z.array(ProposalSchema)

export type ProposalArraySchema = z.infer<typeof ProposalArraySchema>

export const ProposalListSchema = z.object({ value: ProposalArraySchema })

export type ProposalListSchema = z.infer<typeof ProposalListSchema>

export const RecoveryResponseSchema = z.object({
  fullKeySubmitted: BooleanSchema,
  message: StringSchema,
  recoveryThreshold: Uint64Schema,
  submittedCount: Uint64Schema,
})

export type RecoveryResponseSchema = z.infer<typeof RecoveryResponseSchema>

export const ServiceConfigurationSchema = z.object({
  maximumNodeCertificateValidityDays: Uint64Schema,
  maximumServiceCertificateValidityDays: Uint64Schema,
  recentCoseProposalsWindowSize: Uint64Schema,
  recoveryThreshold: Uint64Schema,
})

export type ServiceConfigurationSchema = z.infer<typeof ServiceConfigurationSchema>

export const ServiceStatusSchema = z.enum([
  'Opening',
  'Open',
  'WaitingForRecoveryShares',
  'Recovering',
])

export type ServiceStatusSchema = z.infer<typeof ServiceStatusSchema>

export const ServiceInfoSchema = z.object({
  certificate: StringSchema,
  configuration: ServiceConfigurationSchema.exactOptional(),
  creationTransactionId: TransactionIdSchema.exactOptional(),
  pqCertificate: StringSchema.exactOptional(),
  previousServiceCreationTransactionId: TransactionIdSchema.exactOptional(),
  recoveryCount: Uint64Schema,
  serviceData: JsonSchema,
  status: ServiceStatusSchema,
})

export type ServiceInfoSchema = z.infer<typeof ServiceInfoSchema>

export const StateDigestSchema = z.object({ memberId: MemberIdSchema, stateDigest: StringSchema })

export type StateDigestSchema = z.infer<typeof StateDigestSchema>

export const TransactionSchema = z.object({
  status: TxStatusSchema,
  transactionId: TransactionIdSchema,
})

export type TransactionSchema = z.infer<typeof TransactionSchema>

export const UserIdSchema = z
  .string()
  .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .max(3552)

export type UserIdSchema = z.infer<typeof UserIdSchema>

export const UserSchema = z.object({
  certificate: StringSchema.exactOptional(),
  userData: JsonSchema,
  userId: UserIdSchema,
})

export type UserSchema = z.infer<typeof UserSchema>

export const UserArraySchema = z.array(UserSchema)

export type UserArraySchema = z.infer<typeof UserArraySchema>

export const UsersSchema = z.object({ value: UserArraySchema })

export type UsersSchema = z.infer<typeof UsersSchema>
