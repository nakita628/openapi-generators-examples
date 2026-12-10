import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ 'api-version': z.string().default('latest').exactOptional() }))
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovCommit: t.procedure
    .input(
      z.object({
        'api-version': z.string().default('latest').exactOptional(),
        view_history: BooleanSchema.exactOptional(),
        view_history_since: Uint64Schema.exactOptional(),
      }),
    )
    .output(GetCommitOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposals: t.procedure
    .input(z.object({ 'api-version': z.string().default('latest').exactOptional() }))
    .output(ProposalListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposalsProposalId: t.procedure
    .input(
      z.object({
        proposalId: z.string().regex(/^[a-f0-9]{64}$/),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .output(ProposalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposalsProposalIdActions: t.procedure
    .input(
      z.object({
        proposalId: z.string().regex(/^[a-f0-9]{64}$/),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposalsProposalIdBallotsMemberId: t.procedure
    .input(
      z.object({
        proposalId: z.string().regex(/^[a-f0-9]{64}$/),
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersProposalsProposalIdBallotsMemberIdSubmit: t.procedure
    .input(
      z.object({
        proposalId: z.string().regex(/^[a-f0-9]{64}$/),
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersProposalsProposalIdWithdraw: t.procedure
    .input(
      z.object({
        proposalId: z.string().regex(/^[a-f0-9]{64}$/),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersProposalsCreate: t.procedure
    .input(z.object({ 'api-version': z.string().default('latest').exactOptional() }))
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersStateDigestsMemberId: t.procedure
    .input(
      z.object({
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .output(StateDigestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersStateDigestsMemberIdAck: t.procedure
    .input(
      z.object({
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersStateDigestsMemberIdUpdate: t.procedure
    .input(
      z.object({
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .output(StateDigestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovReceipt: t.procedure
    .input(
      z.object({
        'api-version': z.string().default('latest').exactOptional(),
        transaction_id: TransactionIdSchema,
      }),
    )
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovReceiptCose: t.procedure
    .input(
      z.object({
        'api-version': z.string().default('latest').exactOptional(),
        transaction_id: TransactionIdSchema,
        identity_type: IdentityTypeSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovRecoveryEncryptedSharesMemberId: t.procedure
    .input(
      z.object({
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .output(EncryptedRecoveryShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovRecoveryMembersMemberIdRecover: t.procedure
    .input(
      z.object({
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .output(RecoveryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceConstitution: t.procedure
    .input(z.object({ 'api-version': z.string().default('latest').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceInfo: t.procedure
    .input(z.object({ 'api-version': z.string().default('latest').exactOptional() }))
    .output(ServiceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJavascriptApp: t.procedure
    .input(
      z.object({
        'api-version': z.string().default('latest').exactOptional(),
        case: JavascriptAppCaseSchema.exactOptional(),
      }),
    )
    .output(JavascriptAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJavascriptModules: t.procedure
    .input(z.object({ 'api-version': z.string().default('latest').exactOptional() }))
    .output(JavascriptModulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJavascriptModulesModuleName: t.procedure
    .input(
      z.object({
        moduleName: z.string(),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJoinPolicy: t.procedure
    .input(z.object({ 'api-version': z.string().default('latest').exactOptional() }))
    .output(JoinPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJwk: t.procedure
    .input(z.object({ 'api-version': z.string().default('latest').exactOptional() }))
    .output(JwkInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceMembers: t.procedure
    .input(z.object({ 'api-version': z.string().default('latest').exactOptional() }))
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceMembersMemberId: t.procedure
    .input(
      z.object({
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceNodes: t.procedure
    .input(z.object({ 'api-version': z.string().default('latest').exactOptional() }))
    .output(NodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceNodesNodeId: t.procedure
    .input(
      z.object({
        nodeId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .output(NodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceTransactionsCommit: t.procedure
    .input(z.object({ 'api-version': z.string().default('latest').exactOptional() }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceTransactionsTransactionId: t.procedure
    .input(
      z.object({
        transactionId: z.string().regex(/^[0-9]+\.[0-9]+$/),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceUsers: t.procedure
    .input(z.object({ 'api-version': z.string().default('latest').exactOptional() }))
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceUsersUserId: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
        'api-version': z.string().default('latest').exactOptional(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovTx: t.procedure
    .input(
      z.object({
        'api-version': z.string().default('latest').exactOptional(),
        transaction_id: TransactionIdSchema,
      }),
    )
    .output(GetTxStatusOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
