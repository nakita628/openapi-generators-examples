import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResetFpgaImageAttribute = os.getActionResetFpgaImageAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionResetFpgaImageAttribute = os.postActionResetFpgaImageAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
