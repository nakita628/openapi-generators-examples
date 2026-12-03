import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDBSubnetGroup = os.getActionDeleteDBSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteDBSubnetGroup = os.postActionDeleteDBSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
