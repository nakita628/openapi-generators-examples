import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAllocateAddress = os.getActionAllocateAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAllocateAddress = os.postActionAllocateAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
