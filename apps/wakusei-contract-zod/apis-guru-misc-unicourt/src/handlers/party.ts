import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPartyPartyId = os.getPartyPartyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPartyPartyIdAssociatedAttorneys = os.getPartyPartyIdAssociatedAttorneys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
