import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDBSubnetGroup = os.getActionCreateDBSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateDBSubnetGroup = os.postActionCreateDBSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
