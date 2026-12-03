import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyDBSubnetGroup = os.getActionModifyDBSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyDBSubnetGroup = os.postActionModifyDBSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
