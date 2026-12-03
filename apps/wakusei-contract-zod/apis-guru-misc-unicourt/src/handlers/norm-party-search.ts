import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNormPartySearch = os.getNormPartySearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNormPartySearchNormPartySearchId = os.getNormPartySearchNormPartySearchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
