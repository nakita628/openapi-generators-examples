import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postItemPriceEntitlementsUpdated = os.postItemPriceEntitlementsUpdated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
