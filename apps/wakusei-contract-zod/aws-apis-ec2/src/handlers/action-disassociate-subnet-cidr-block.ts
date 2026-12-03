import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateSubnetCidrBlock = os.getActionDisassociateSubnetCidrBlock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDisassociateSubnetCidrBlock =
  os.postActionDisassociateSubnetCidrBlock.handler(async ({ input }) => { throw new Error('Not implemented') })
