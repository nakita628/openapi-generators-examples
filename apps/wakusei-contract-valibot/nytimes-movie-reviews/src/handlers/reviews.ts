import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReviewsSearchJson = os.getReviewsSearchJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReviewsResourceTypeJson = os.getReviewsResourceTypeJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
