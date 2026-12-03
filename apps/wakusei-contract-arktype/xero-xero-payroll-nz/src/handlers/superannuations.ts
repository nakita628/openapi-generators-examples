import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSuperannuations = os.getSuperannuations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSuperannuations = os.postSuperannuations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSuperannuationsSuperannuationID = os.getSuperannuationsSuperannuationID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
