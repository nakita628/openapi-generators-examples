import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGovernanceCommittee = os.getGovernanceCommittee.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovernanceCommitteeVotes = os.getGovernanceCommitteeVotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovernanceCommitteeCcIdVotes = os.getGovernanceCommitteeCcIdVotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovernanceDreps = os.getGovernanceDreps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovernanceDrepsDrepId = os.getGovernanceDrepsDrepId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovernanceDrepsDrepIdDelegators = os.getGovernanceDrepsDrepIdDelegators.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovernanceDrepsDrepIdMetadata = os.getGovernanceDrepsDrepIdMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovernanceDrepsDrepIdUpdates = os.getGovernanceDrepsDrepIdUpdates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovernanceDrepsDrepIdVotes = os.getGovernanceDrepsDrepIdVotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovernanceProposals = os.getGovernanceProposals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovernanceProposalsTxHashCertIndex =
  os.getGovernanceProposalsTxHashCertIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovernanceProposalsTxHashCertIndexParameters =
  os.getGovernanceProposalsTxHashCertIndexParameters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovernanceProposalsTxHashCertIndexWithdrawals =
  os.getGovernanceProposalsTxHashCertIndexWithdrawals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovernanceProposalsTxHashCertIndexVotes =
  os.getGovernanceProposalsTxHashCertIndexVotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovernanceProposalsTxHashCertIndexMetadata =
  os.getGovernanceProposalsTxHashCertIndexMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovernanceProposalsGovActionId = os.getGovernanceProposalsGovActionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGovernanceProposalsGovActionIdParameters =
  os.getGovernanceProposalsGovActionIdParameters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovernanceProposalsGovActionIdWithdrawals =
  os.getGovernanceProposalsGovActionIdWithdrawals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovernanceProposalsGovActionIdVotes =
  os.getGovernanceProposalsGovActionIdVotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGovernanceProposalsGovActionIdMetadata =
  os.getGovernanceProposalsGovActionIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
