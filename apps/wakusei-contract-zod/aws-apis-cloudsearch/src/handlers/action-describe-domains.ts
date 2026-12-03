import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDomains = os.getActionDescribeDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeDomains = os.postActionDescribeDomains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
