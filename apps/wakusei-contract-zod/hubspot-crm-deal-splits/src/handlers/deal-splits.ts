import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDealSplits202609BatchRead = os.postDealSplits202609BatchRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDealSplits202609BatchUpsert = os.postDealSplits202609BatchUpsert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
