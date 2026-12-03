import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGovApi = os.getGovApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovCommit = os.getGovCommit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovMembersProposals = os.getGovMembersProposals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovMembersProposalsProposalId = os.getGovMembersProposalsProposalId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovMembersProposalsProposalIdActions =
  os.getGovMembersProposalsProposalIdActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovMembersProposalsProposalIdBallotsMemberId =
  os.getGovMembersProposalsProposalIdBallotsMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGovMembersProposalsProposalIdBallotsMemberIdSubmit =
  os.postGovMembersProposalsProposalIdBallotsMemberIdSubmit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGovMembersProposalsProposalIdWithdraw =
  os.postGovMembersProposalsProposalIdWithdraw.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGovMembersProposalsCreate = os.postGovMembersProposalsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovMembersStateDigestsMemberId = os.getGovMembersStateDigestsMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGovMembersStateDigestsMemberIdAck =
  os.postGovMembersStateDigestsMemberIdAck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGovMembersStateDigestsMemberIdUpdate =
  os.postGovMembersStateDigestsMemberIdUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovReceipt = os.getGovReceipt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovReceiptCose = os.getGovReceiptCose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovRecoveryEncryptedSharesMemberId =
  os.getGovRecoveryEncryptedSharesMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGovRecoveryMembersMemberIdRecover =
  os.postGovRecoveryMembersMemberIdRecover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovServiceConstitution = os.getGovServiceConstitution.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovServiceInfo = os.getGovServiceInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovServiceJavascriptApp = os.getGovServiceJavascriptApp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovServiceJavascriptModules = os.getGovServiceJavascriptModules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovServiceJavascriptModulesModuleName =
  os.getGovServiceJavascriptModulesModuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovServiceJoinPolicy = os.getGovServiceJoinPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovServiceJwk = os.getGovServiceJwk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovServiceMembers = os.getGovServiceMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovServiceMembersMemberId = os.getGovServiceMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovServiceNodes = os.getGovServiceNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovServiceNodesNodeId = os.getGovServiceNodesNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovServiceTransactionsCommit = os.getGovServiceTransactionsCommit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovServiceTransactionsTransactionId =
  os.getGovServiceTransactionsTransactionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovServiceUsers = os.getGovServiceUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovServiceUsersUserId = os.getGovServiceUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovTx = os.getGovTx.handler(async ({ input }) => { throw new Error('Not implemented') })
