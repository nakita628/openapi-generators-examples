import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateSubnetCidrBlock = os.getActionAssociateSubnetCidrBlock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAssociateSubnetCidrBlock = os.postActionAssociateSubnetCidrBlock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
