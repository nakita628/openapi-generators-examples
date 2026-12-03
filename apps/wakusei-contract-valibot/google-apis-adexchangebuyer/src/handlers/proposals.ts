import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postProposalsInsert = os.postProposalsInsert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProposalsSearch = os.getProposalsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProposalsProposalId = os.getProposalsProposalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProposalsProposalIdDeals = os.getProposalsProposalIdDeals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProposalsProposalIdDealsDelete = os.postProposalsProposalIdDealsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProposalsProposalIdDealsInsert = os.postProposalsProposalIdDealsInsert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProposalsProposalIdDealsUpdate = os.postProposalsProposalIdDealsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProposalsProposalIdNotes = os.getProposalsProposalIdNotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProposalsProposalIdNotesInsert = os.postProposalsProposalIdNotesInsert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProposalsProposalIdSetupcomplete = os.postProposalsProposalIdSetupcomplete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putProposalsProposalIdRevisionNumberUpdateAction =
  os.putProposalsProposalIdRevisionNumberUpdateAction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProposalsProposalIdRevisionNumberUpdateAction =
  os.patchProposalsProposalIdRevisionNumberUpdateAction.handler(async ({ input }) => { throw new Error('Not implemented') })
