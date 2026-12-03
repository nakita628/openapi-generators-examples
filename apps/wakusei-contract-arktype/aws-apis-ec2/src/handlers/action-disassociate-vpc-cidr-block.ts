import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateVpcCidrBlock = os.getActionDisassociateVpcCidrBlock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDisassociateVpcCidrBlock = os.postActionDisassociateVpcCidrBlock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
