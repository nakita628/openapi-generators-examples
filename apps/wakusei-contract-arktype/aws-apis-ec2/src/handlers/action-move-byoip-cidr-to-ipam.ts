import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionMoveByoipCidrToIpam = os.getActionMoveByoipCidrToIpam.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionMoveByoipCidrToIpam = os.postActionMoveByoipCidrToIpam.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
