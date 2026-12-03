import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNetworksNetworkIdMembers = os.getNetworksNetworkIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNetworksNetworkIdMembers = os.postNetworksNetworkIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNetworks = os.getNetworks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNetworks = os.postNetworks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNetworksNetworkIdNodes = os.getNetworksNetworkIdNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNetworksNetworkIdNodes = os.postNetworksNetworkIdNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNetworksNetworkIdProposals = os.getNetworksNetworkIdProposals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNetworksNetworkIdProposals = os.postNetworksNetworkIdProposals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNetworksNetworkIdMembersMemberId = os.getNetworksNetworkIdMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNetworksNetworkIdMembersMemberId =
  os.deleteNetworksNetworkIdMembersMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchNetworksNetworkIdMembersMemberId =
  os.patchNetworksNetworkIdMembersMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNetworksNetworkIdNodesNodeId = os.getNetworksNetworkIdNodesNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNetworksNetworkIdNodesNodeId = os.deleteNetworksNetworkIdNodesNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchNetworksNetworkIdNodesNodeId = os.patchNetworksNetworkIdNodesNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNetworksNetworkId = os.getNetworksNetworkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNetworksNetworkIdProposalsProposalId =
  os.getNetworksNetworkIdProposalsProposalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNetworksNetworkIdProposalsProposalIdVotes =
  os.getNetworksNetworkIdProposalsProposalIdVotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNetworksNetworkIdProposalsProposalIdVotes =
  os.postNetworksNetworkIdProposalsProposalIdVotes.handler(async ({ input }) => { throw new Error('Not implemented') })
