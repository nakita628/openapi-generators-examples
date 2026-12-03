import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAlbumsItemIdInstantMix = os.getAlbumsItemIdInstantMix.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlbumsItemIdSimilar = os.getAlbumsItemIdSimilar.handler(async ({ input }) => { throw new Error('Not implemented') })
