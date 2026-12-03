import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateAddress = os.getActionDisassociateAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDisassociateAddress = os.postActionDisassociateAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
