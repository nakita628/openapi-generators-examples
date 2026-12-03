import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeClusters = os.getActionDescribeClusters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeClusters = os.postActionDescribeClusters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
