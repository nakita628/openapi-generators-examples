import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJurisdictions = os.getJurisdictions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJurisdictionsJurisdictionId = os.getJurisdictionsJurisdictionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
