import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOtherCosts = os.getOtherCosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOtherCosts = os.postOtherCosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOtherCostsId = os.getOtherCostsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOtherCostsId = os.patchOtherCostsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOtherCostsIdRestoration = os.postOtherCostsIdRestoration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOtherCostsIdCancellation = os.postOtherCostsIdCancellation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
