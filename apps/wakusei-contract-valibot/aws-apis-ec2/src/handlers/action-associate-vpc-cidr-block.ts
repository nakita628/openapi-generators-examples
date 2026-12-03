import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateVpcCidrBlock = os.getActionAssociateVpcCidrBlock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAssociateVpcCidrBlock = os.postActionAssociateVpcCidrBlock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
