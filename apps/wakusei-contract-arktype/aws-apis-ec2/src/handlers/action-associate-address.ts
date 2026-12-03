import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateAddress = os.getActionAssociateAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAssociateAddress = os.postActionAssociateAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
