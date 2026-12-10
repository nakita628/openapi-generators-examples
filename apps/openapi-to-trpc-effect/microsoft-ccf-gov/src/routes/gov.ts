import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovCommit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
          view_history: Schema.optionalKey(BooleanSchema),
          view_history_since: Schema.optionalKey(Uint64Schema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCommitOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposalsProposalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposalsProposalIdActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposalsProposalIdBallotsMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersProposalsProposalIdBallotsMemberIdSubmit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersProposalsProposalIdWithdraw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersProposalsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersStateDigestsMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StateDigestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersStateDigestsMemberIdAck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersStateDigestsMemberIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StateDigestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovReceipt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
          transaction_id: TransactionIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovReceiptCose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
          transaction_id: TransactionIdSchema,
          identity_type: Schema.optionalKey(IdentityTypeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovRecoveryEncryptedSharesMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EncryptedRecoveryShareSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovRecoveryMembersMemberIdRecover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecoveryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceConstitution: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJavascriptApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
          case: Schema.optionalKey(JavascriptAppCaseSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JavascriptAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJavascriptModules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JavascriptModulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJavascriptModulesModuleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          moduleName: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJoinPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JoinPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJwk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JwkInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memberId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceTransactionsCommit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceTransactionsTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+$/)),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
            Schema.makeFilter((input) => [...input].length <= 3552, {
              expected: 'a string of at most 3552 characters',
            }),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovTx: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
          transaction_id: TransactionIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTxStatusOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
