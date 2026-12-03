import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAdvertiseByoipCidr = os.getActionAdvertiseByoipCidr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAdvertiseByoipCidr = os.postActionAdvertiseByoipCidr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
