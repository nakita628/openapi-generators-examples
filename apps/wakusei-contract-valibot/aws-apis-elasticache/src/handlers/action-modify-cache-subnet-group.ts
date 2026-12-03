import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyCacheSubnetGroup = os.getActionModifyCacheSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyCacheSubnetGroup = os.postActionModifyCacheSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
