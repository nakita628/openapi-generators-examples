import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifySubnetAttribute = os.getActionModifySubnetAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifySubnetAttribute = os.postActionModifySubnetAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
