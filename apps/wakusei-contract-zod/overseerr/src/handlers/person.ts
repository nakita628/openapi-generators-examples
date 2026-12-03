import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPersonPersonId = os.getPersonPersonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPersonPersonIdCombinedCredits = os.getPersonPersonIdCombinedCredits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
