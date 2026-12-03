import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1alphaNameActivate = os.postV1alphaNameActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alphaNameArchive = os.postV1alphaNameArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alphaParentBiddingFunctions = os.getV1alphaParentBiddingFunctions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alphaParentBiddingFunctions = os.postV1alphaParentBiddingFunctions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
