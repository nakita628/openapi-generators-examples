import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
} from './components'

export const contract = {
  getGovApi: oc
    .route({
      method: 'GET',
      path: '/gov/api',
      summary: 'OpenAPI schema',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string') }))
    .output(JsonSchema),
  getGovCommit: oc
    .route({
      method: 'GET',
      path: '/gov/commit',
      summary: 'Current commit level',
      description: 'Latest transaction ID that has been committed on the service',
      successDescription: 'Default response description',
    })
    .input(
      type({
        'api-version?': type('string'),
        'view_history?': BooleanSchema,
        'view_history_since?': Uint64Schema,
      }),
    )
    .output(GetCommitOutSchema),
  getGovMembersProposals: oc
    .route({
      method: 'GET',
      path: '/gov/members/proposals',
      summary: 'List governance proposals',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string') }))
    .output(ProposalListSchema),
  getGovMembersProposalsProposalId: oc
    .route({
      method: 'GET',
      path: '/gov/members/proposals/{proposalId}',
      summary: 'Get a governance proposal',
      successDescription: 'Default response description',
    })
    .input(
      type({ proposalId: type('string').and(/^[a-f0-9]{64}$/), 'api-version?': type('string') }),
    )
    .output(ProposalSchema),
  getGovMembersProposalsProposalIdActions: oc
    .route({
      method: 'GET',
      path: '/gov/members/proposals/{proposalId}/actions',
      summary: "Get a proposal's actions",
      successDescription: 'Default response description',
    })
    .input(
      type({ proposalId: type('string').and(/^[a-f0-9]{64}$/), 'api-version?': type('string') }),
    )
    .output(JsonSchema),
  getGovMembersProposalsProposalIdBallotsMemberId: oc
    .route({
      method: 'GET',
      path: '/gov/members/proposals/{proposalId}/ballots/{memberId}',
      summary: "Get a member's ballot",
      successDescription: 'Default response description',
    })
    .input(
      type({
        proposalId: type('string').and(/^[a-f0-9]{64}$/),
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': type('string'),
      }),
    ),
  postGovMembersProposalsProposalIdBallotsMemberIdSubmit: oc
    .route({
      method: 'POST',
      path: '/gov/members/proposals/{proposalId}/ballots/{memberId}:submit',
      summary: 'Submit a ballot',
      successDescription: 'Default response description',
    })
    .input(
      type({
        proposalId: type('string').and(/^[a-f0-9]{64}$/),
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': type('string'),
      }),
    )
    .output(ProposalSchema),
  postGovMembersProposalsProposalIdWithdraw: oc
    .route({
      method: 'POST',
      path: '/gov/members/proposals/{proposalId}:withdraw',
      summary: 'Withdraw a governance proposal',
      successDescription: 'Default response description',
    })
    .input(
      type({ proposalId: type('string').and(/^[a-f0-9]{64}$/), 'api-version?': type('string') }),
    )
    .output(ProposalSchema),
  postGovMembersProposalsCreate: oc
    .route({
      method: 'POST',
      path: '/gov/members/proposals:create',
      summary: 'Create a governance proposal',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string') }))
    .output(ProposalSchema),
  getGovMembersStateDigestsMemberId: oc
    .route({
      method: 'GET',
      path: '/gov/members/state-digests/{memberId}',
      summary: "Get a member's state digest",
      successDescription: 'Default response description',
    })
    .input(
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': type('string'),
      }),
    )
    .output(StateDigestSchema),
  postGovMembersStateDigestsMemberIdAck: oc
    .route({
      method: 'POST',
      path: '/gov/members/state-digests/{memberId}:ack',
      summary: "Acknowledge a member's state digest",
      successStatus: 204,
      successDescription: 'Default response description',
    })
    .input(
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': type('string'),
      }),
    ),
  postGovMembersStateDigestsMemberIdUpdate: oc
    .route({
      method: 'POST',
      path: '/gov/members/state-digests/{memberId}:update',
      summary: "Update a member's state digest",
      successDescription: 'Default response description',
    })
    .input(
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': type('string'),
      }),
    )
    .output(StateDigestSchema),
  getGovReceipt: oc
    .route({
      method: 'GET',
      path: '/gov/receipt',
      summary: 'Receipt for a transaction',
      description: 'A signed statement from the service over a transaction entry in the ledger',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string'), transaction_id: TransactionIdSchema }))
    .output(JsonSchema),
  getGovReceiptCose: oc
    .route({
      method: 'GET',
      path: '/gov/receipt/cose',
      summary: 'COSE receipt for a transaction',
      description:
        'A COSE Sign1 envelope containing a signed statement from the service over a transaction entry in the ledger, with a Merkle proof in the unprotected header. See https://datatracker.ietf.org/doc/draft-ietf-scitt-receipts-ccf-profile/ for a complete description. The statement is signed by the CLASSICAL service identity, or by the PQ service identity if identity_type is PQ, in which case only transactions signed by a service with a PQ identity have a receipt.',
      successDescription: 'Default response description',
    })
    .input(
      type({
        'api-version?': type('string'),
        transaction_id: TransactionIdSchema,
        'identity_type?': IdentityTypeSchema,
      }),
    ),
  getGovRecoveryEncryptedSharesMemberId: oc
    .route({
      method: 'GET',
      path: '/gov/recovery/encrypted-shares/{memberId}',
      summary: 'Get an encrypted recovery share',
      successDescription: 'Default response description',
    })
    .input(
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': type('string'),
      }),
    )
    .output(EncryptedRecoveryShareSchema),
  postGovRecoveryMembersMemberIdRecover: oc
    .route({
      method: 'POST',
      path: '/gov/recovery/members/{memberId}:recover',
      summary: 'Submit a recovery share',
      successDescription: 'Default response description',
    })
    .input(
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': type('string'),
      }),
    )
    .output(RecoveryResponseSchema),
  getGovServiceConstitution: oc
    .route({
      method: 'GET',
      path: '/gov/service/constitution',
      summary: 'Get the service constitution',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string') })),
  getGovServiceInfo: oc
    .route({
      method: 'GET',
      path: '/gov/service/info',
      summary: 'Get service information',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string') }))
    .output(ServiceInfoSchema),
  getGovServiceJavascriptApp: oc
    .route({
      method: 'GET',
      path: '/gov/service/javascript-app',
      summary: 'Get the installed JavaScript application',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string'), 'case?': JavascriptAppCaseSchema }))
    .output(JavascriptAppSchema),
  getGovServiceJavascriptModules: oc
    .route({
      method: 'GET',
      path: '/gov/service/javascript-modules',
      summary: 'List JavaScript modules',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string') }))
    .output(JavascriptModulesSchema),
  getGovServiceJavascriptModulesModuleName: oc
    .route({
      method: 'GET',
      path: '/gov/service/javascript-modules/{moduleName}',
      summary: 'Get a JavaScript module',
      successDescription: 'Default response description',
    })
    .input(type({ moduleName: type('string'), 'api-version?': type('string') })),
  getGovServiceJoinPolicy: oc
    .route({
      method: 'GET',
      path: '/gov/service/join-policy',
      summary: 'Get the service join policy',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string') }))
    .output(JoinPolicySchema),
  getGovServiceJwk: oc
    .route({
      method: 'GET',
      path: '/gov/service/jwk',
      summary: 'Get accepted JWT issuers and keys',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string') }))
    .output(JwkInfoSchema),
  getGovServiceMembers: oc
    .route({
      method: 'GET',
      path: '/gov/service/members',
      summary: 'List consortium members',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string') }))
    .output(MembersSchema),
  getGovServiceMembersMemberId: oc
    .route({
      method: 'GET',
      path: '/gov/service/members/{memberId}',
      summary: 'Get a consortium member',
      successDescription: 'Default response description',
    })
    .input(
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': type('string'),
      }),
    )
    .output(MemberSchema),
  getGovServiceNodes: oc
    .route({
      method: 'GET',
      path: '/gov/service/nodes',
      summary: 'List service nodes',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string') }))
    .output(NodesSchema),
  getGovServiceNodesNodeId: oc
    .route({
      method: 'GET',
      path: '/gov/service/nodes/{nodeId}',
      summary: 'Get a service node',
      successDescription: 'Default response description',
    })
    .input(
      type({
        nodeId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': type('string'),
      }),
    )
    .output(NodeSchema),
  getGovServiceTransactionsCommit: oc
    .route({
      method: 'GET',
      path: '/gov/service/transactions/commit',
      summary: 'Get the latest committed transaction',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string') }))
    .output(TransactionSchema),
  getGovServiceTransactionsTransactionId: oc
    .route({
      method: 'GET',
      path: '/gov/service/transactions/{transactionId}',
      summary: 'Get transaction status',
      successDescription: 'Default response description',
    })
    .input(
      type({
        transactionId: type('string').and(/^[0-9]+\.[0-9]+$/),
        'api-version?': type('string'),
      }),
    )
    .output(TransactionSchema),
  getGovServiceUsers: oc
    .route({
      method: 'GET',
      path: '/gov/service/users',
      summary: 'List application users',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string') }))
    .output(UsersSchema),
  getGovServiceUsersUserId: oc
    .route({
      method: 'GET',
      path: '/gov/service/users/{userId}',
      summary: 'Get an application user',
      successDescription: 'Default response description',
    })
    .input(
      type({
        userId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': type('string'),
      }),
    )
    .output(UserSchema),
  getGovTx: oc
    .route({
      method: 'GET',
      path: '/gov/tx',
      summary: 'Current status of a transaction',
      description: 'Possible statuses returned are Unknown, Pending, Committed or Invalid.',
      successDescription: 'Default response description',
    })
    .input(type({ 'api-version?': type('string'), transaction_id: TransactionIdSchema }))
    .output(GetTxStatusOutSchema),
}
