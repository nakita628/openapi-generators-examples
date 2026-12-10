import { os } from '@orpc/server'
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

export const getGovApi = os
  .route({
    method: 'GET',
    path: '/gov/api',
    summary: 'OpenAPI schema',
    successDescription: 'Default response description',
  })
  .input(v.object({ 'api-version': v.optional(v.optional(v.string(), 'latest')) }))
  .output(JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovCommit = os
  .route({
    method: 'GET',
    path: '/gov/commit',
    summary: 'Current commit level',
    description: 'Latest transaction ID that has been committed on the service',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      'api-version': v.optional(v.optional(v.string(), 'latest')),
      view_history: v.optional(BooleanSchema),
      view_history_since: v.optional(Uint64Schema),
    }),
  )
  .output(GetCommitOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovMembersProposals = os
  .route({
    method: 'GET',
    path: '/gov/members/proposals',
    summary: 'List governance proposals',
    successDescription: 'Default response description',
  })
  .input(v.object({ 'api-version': v.optional(v.optional(v.string(), 'latest')) }))
  .output(ProposalListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovMembersProposalsProposalId = os
  .route({
    method: 'GET',
    path: '/gov/members/proposals/{proposalId}',
    summary: 'Get a governance proposal',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovMembersProposalsProposalIdActions = os
  .route({
    method: 'GET',
    path: '/gov/members/proposals/{proposalId}/actions',
    summary: "Get a proposal's actions",
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .output(JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovMembersProposalsProposalIdBallotsMemberId = os
  .route({
    method: 'GET',
    path: '/gov/members/proposals/{proposalId}/ballots/{memberId}',
    summary: "Get a member's ballot",
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
      memberId: v.pipe(
        v.string(),
        v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        v.maxCodePoints(3552),
      ),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGovMembersProposalsProposalIdBallotsMemberIdSubmit = os
  .route({
    method: 'POST',
    path: '/gov/members/proposals/{proposalId}/ballots/{memberId}:submit',
    summary: 'Submit a ballot',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
      memberId: v.pipe(
        v.string(),
        v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        v.maxCodePoints(3552),
      ),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGovMembersProposalsProposalIdWithdraw = os
  .route({
    method: 'POST',
    path: '/gov/members/proposals/{proposalId}:withdraw',
    summary: 'Withdraw a governance proposal',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGovMembersProposalsCreate = os
  .route({
    method: 'POST',
    path: '/gov/members/proposals:create',
    summary: 'Create a governance proposal',
    successDescription: 'Default response description',
  })
  .input(v.object({ 'api-version': v.optional(v.optional(v.string(), 'latest')) }))
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovMembersStateDigestsMemberId = os
  .route({
    method: 'GET',
    path: '/gov/members/state-digests/{memberId}',
    summary: "Get a member's state digest",
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      memberId: v.pipe(
        v.string(),
        v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        v.maxCodePoints(3552),
      ),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .output(StateDigestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGovMembersStateDigestsMemberIdAck = os
  .route({
    method: 'POST',
    path: '/gov/members/state-digests/{memberId}:ack',
    summary: "Acknowledge a member's state digest",
    successStatus: 204,
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      memberId: v.pipe(
        v.string(),
        v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        v.maxCodePoints(3552),
      ),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGovMembersStateDigestsMemberIdUpdate = os
  .route({
    method: 'POST',
    path: '/gov/members/state-digests/{memberId}:update',
    summary: "Update a member's state digest",
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      memberId: v.pipe(
        v.string(),
        v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        v.maxCodePoints(3552),
      ),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .output(StateDigestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovReceipt = os
  .route({
    method: 'GET',
    path: '/gov/receipt',
    summary: 'Receipt for a transaction',
    description: 'A signed statement from the service over a transaction entry in the ledger',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      'api-version': v.optional(v.optional(v.string(), 'latest')),
      transaction_id: TransactionIdSchema,
    }),
  )
  .output(JsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovReceiptCose = os
  .route({
    method: 'GET',
    path: '/gov/receipt/cose',
    summary: 'COSE receipt for a transaction',
    description:
      'A COSE Sign1 envelope containing a signed statement from the service over a transaction entry in the ledger, with a Merkle proof in the unprotected header. See https://datatracker.ietf.org/doc/draft-ietf-scitt-receipts-ccf-profile/ for a complete description. The statement is signed by the CLASSICAL service identity, or by the PQ service identity if identity_type is PQ, in which case only transactions signed by a service with a PQ identity have a receipt.',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      'api-version': v.optional(v.optional(v.string(), 'latest')),
      transaction_id: TransactionIdSchema,
      identity_type: v.optional(IdentityTypeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovRecoveryEncryptedSharesMemberId = os
  .route({
    method: 'GET',
    path: '/gov/recovery/encrypted-shares/{memberId}',
    summary: 'Get an encrypted recovery share',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      memberId: v.pipe(
        v.string(),
        v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        v.maxCodePoints(3552),
      ),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .output(EncryptedRecoveryShareSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGovRecoveryMembersMemberIdRecover = os
  .route({
    method: 'POST',
    path: '/gov/recovery/members/{memberId}:recover',
    summary: 'Submit a recovery share',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      memberId: v.pipe(
        v.string(),
        v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        v.maxCodePoints(3552),
      ),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .output(RecoveryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceConstitution = os
  .route({
    method: 'GET',
    path: '/gov/service/constitution',
    summary: 'Get the service constitution',
    successDescription: 'Default response description',
  })
  .input(v.object({ 'api-version': v.optional(v.optional(v.string(), 'latest')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceInfo = os
  .route({
    method: 'GET',
    path: '/gov/service/info',
    summary: 'Get service information',
    successDescription: 'Default response description',
  })
  .input(v.object({ 'api-version': v.optional(v.optional(v.string(), 'latest')) }))
  .output(ServiceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceJavascriptApp = os
  .route({
    method: 'GET',
    path: '/gov/service/javascript-app',
    summary: 'Get the installed JavaScript application',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      'api-version': v.optional(v.optional(v.string(), 'latest')),
      case: v.optional(JavascriptAppCaseSchema),
    }),
  )
  .output(JavascriptAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceJavascriptModules = os
  .route({
    method: 'GET',
    path: '/gov/service/javascript-modules',
    summary: 'List JavaScript modules',
    successDescription: 'Default response description',
  })
  .input(v.object({ 'api-version': v.optional(v.optional(v.string(), 'latest')) }))
  .output(JavascriptModulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceJavascriptModulesModuleName = os
  .route({
    method: 'GET',
    path: '/gov/service/javascript-modules/{moduleName}',
    summary: 'Get a JavaScript module',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      moduleName: v.string(),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceJoinPolicy = os
  .route({
    method: 'GET',
    path: '/gov/service/join-policy',
    summary: 'Get the service join policy',
    successDescription: 'Default response description',
  })
  .input(v.object({ 'api-version': v.optional(v.optional(v.string(), 'latest')) }))
  .output(JoinPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceJwk = os
  .route({
    method: 'GET',
    path: '/gov/service/jwk',
    summary: 'Get accepted JWT issuers and keys',
    successDescription: 'Default response description',
  })
  .input(v.object({ 'api-version': v.optional(v.optional(v.string(), 'latest')) }))
  .output(JwkInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceMembers = os
  .route({
    method: 'GET',
    path: '/gov/service/members',
    summary: 'List consortium members',
    successDescription: 'Default response description',
  })
  .input(v.object({ 'api-version': v.optional(v.optional(v.string(), 'latest')) }))
  .output(MembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceMembersMemberId = os
  .route({
    method: 'GET',
    path: '/gov/service/members/{memberId}',
    summary: 'Get a consortium member',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      memberId: v.pipe(
        v.string(),
        v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        v.maxCodePoints(3552),
      ),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceNodes = os
  .route({
    method: 'GET',
    path: '/gov/service/nodes',
    summary: 'List service nodes',
    successDescription: 'Default response description',
  })
  .input(v.object({ 'api-version': v.optional(v.optional(v.string(), 'latest')) }))
  .output(NodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceNodesNodeId = os
  .route({
    method: 'GET',
    path: '/gov/service/nodes/{nodeId}',
    summary: 'Get a service node',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      nodeId: v.pipe(
        v.string(),
        v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        v.maxCodePoints(3552),
      ),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .output(NodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceTransactionsCommit = os
  .route({
    method: 'GET',
    path: '/gov/service/transactions/commit',
    summary: 'Get the latest committed transaction',
    successDescription: 'Default response description',
  })
  .input(v.object({ 'api-version': v.optional(v.optional(v.string(), 'latest')) }))
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceTransactionsTransactionId = os
  .route({
    method: 'GET',
    path: '/gov/service/transactions/{transactionId}',
    summary: 'Get transaction status',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      transactionId: v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+$/)),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceUsers = os
  .route({
    method: 'GET',
    path: '/gov/service/users',
    summary: 'List application users',
    successDescription: 'Default response description',
  })
  .input(v.object({ 'api-version': v.optional(v.optional(v.string(), 'latest')) }))
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovServiceUsersUserId = os
  .route({
    method: 'GET',
    path: '/gov/service/users/{userId}',
    summary: 'Get an application user',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        v.maxCodePoints(3552),
      ),
      'api-version': v.optional(v.optional(v.string(), 'latest')),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovTx = os
  .route({
    method: 'GET',
    path: '/gov/tx',
    summary: 'Current status of a transaction',
    description: 'Possible statuses returned are Unknown, Pending, Committed or Invalid.',
    successDescription: 'Default response description',
  })
  .input(
    v.object({
      'api-version': v.optional(v.optional(v.string(), 'latest')),
      transaction_id: TransactionIdSchema,
    }),
  )
  .output(GetTxStatusOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
