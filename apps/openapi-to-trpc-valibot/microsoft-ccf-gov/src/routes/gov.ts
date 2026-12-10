import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  EncryptedRecoveryShareSchema,
  GetCommitOutSchema,
  GetTxStatusOutSchema,
  IdentityTypeSchema,
  JavascriptAppCaseSchema,
  JavascriptAppSchema,
  JavascriptModulesSchema,
  JoinPolicySchema,
  JsonSchema,
  JwkInfoSchema,
  MemberSchema,
  MembersSchema,
  NodeSchema,
  NodesSchema,
  ProposalListSchema,
  ProposalSchema,
  RecoveryResponseSchema,
  ServiceInfoSchema,
  StateDigestSchema,
  TransactionIdSchema,
  TransactionSchema,
  Uint64Schema,
  UserSchema,
  UsersSchema,
} from '../components'

const t = initTRPC.create()

export const govRouter = t.router({
  getGovApi: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), 'latest') }))
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovCommit: t.procedure
    .input(
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        view_history: v.optional(BooleanSchema),
        view_history_since: v.optional(Uint64Schema),
      }),
    )
    .output(GetCommitOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposals: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), 'latest') }))
    .output(ProposalListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposalsProposalId: t.procedure
    .input(
      v.object({
        proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .output(ProposalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposalsProposalIdActions: t.procedure
    .input(
      v.object({
        proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposalsProposalIdBallotsMemberId: t.procedure
    .input(
      v.object({
        proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersProposalsProposalIdBallotsMemberIdSubmit: t.procedure
    .input(
      v.object({
        proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersProposalsProposalIdWithdraw: t.procedure
    .input(
      v.object({
        proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersProposalsCreate: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), 'latest') }))
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersStateDigestsMemberId: t.procedure
    .input(
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .output(StateDigestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersStateDigestsMemberIdAck: t.procedure
    .input(
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersStateDigestsMemberIdUpdate: t.procedure
    .input(
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .output(StateDigestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovReceipt: t.procedure
    .input(
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        transaction_id: TransactionIdSchema,
      }),
    )
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovReceiptCose: t.procedure
    .input(
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        transaction_id: TransactionIdSchema,
        identity_type: v.optional(IdentityTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovRecoveryEncryptedSharesMemberId: t.procedure
    .input(
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .output(EncryptedRecoveryShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovRecoveryMembersMemberIdRecover: t.procedure
    .input(
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .output(RecoveryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceConstitution: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), 'latest') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceInfo: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), 'latest') }))
    .output(ServiceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJavascriptApp: t.procedure
    .input(
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        case: v.optional(JavascriptAppCaseSchema),
      }),
    )
    .output(JavascriptAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJavascriptModules: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), 'latest') }))
    .output(JavascriptModulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJavascriptModulesModuleName: t.procedure
    .input(v.object({ moduleName: v.string(), 'api-version': v.optional(v.string(), 'latest') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJoinPolicy: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), 'latest') }))
    .output(JoinPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJwk: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), 'latest') }))
    .output(JwkInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceMembers: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), 'latest') }))
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceMembersMemberId: t.procedure
    .input(
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceNodes: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), 'latest') }))
    .output(NodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceNodesNodeId: t.procedure
    .input(
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .output(NodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceTransactionsCommit: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), 'latest') }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceTransactionsTransactionId: t.procedure
    .input(
      v.object({
        transactionId: v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+$/)),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceUsers: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), 'latest') }))
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceUsersUserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
        'api-version': v.optional(v.string(), 'latest'),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovTx: t.procedure
    .input(
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        transaction_id: TransactionIdSchema,
      }),
    )
    .output(GetTxStatusOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
