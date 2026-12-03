import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHouseVote = os.getHouseVote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHouseVoteCongress = os.getHouseVoteCongress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHouseVoteCongressSession = os.getHouseVoteCongressSession.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHouseVoteCongressSessionVoteNumber =
  os.getHouseVoteCongressSessionVoteNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHouseVoteCongressSessionVoteNumberMembers =
  os.getHouseVoteCongressSessionVoteNumberMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
