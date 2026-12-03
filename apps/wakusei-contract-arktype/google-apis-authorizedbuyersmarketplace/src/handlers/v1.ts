import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1AuctionPackageSubscribeClients = os.postV1AuctionPackageSubscribeClients.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AuctionPackageUnsubscribeClients =
  os.postV1AuctionPackageUnsubscribeClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BuyerProposalsSendRfp = os.postV1BuyerProposalsSendRfp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DealAddCreative = os.postV1DealAddCreative.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DealSetReadyToServe = os.postV1DealSetReadyToServe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameAccept = os.postV1NameAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameActivate = os.postV1NameActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameDeactivate = os.postV1NameDeactivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NamePause = os.postV1NamePause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameResume = os.postV1NameResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameSubscribe = os.postV1NameSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameUnsubscribe = os.postV1NameUnsubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAuctionPackages = os.getV1ParentAuctionPackages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentClients = os.getV1ParentClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentClients = os.postV1ParentClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentDeals = os.getV1ParentDeals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDealsBatchUpdate = os.postV1ParentDealsBatchUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentFinalizedDeals = os.getV1ParentFinalizedDeals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentProposals = os.getV1ParentProposals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentPublisherProfiles = os.getV1ParentPublisherProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentUsers = os.getV1ParentUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentUsers = os.postV1ParentUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProposalAddNote = os.postV1ProposalAddNote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProposalCancelNegotiation = os.postV1ProposalCancelNegotiation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
