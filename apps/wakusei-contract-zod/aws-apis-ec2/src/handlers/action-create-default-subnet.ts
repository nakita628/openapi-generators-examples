import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDefaultSubnet = os.getActionCreateDefaultSubnet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateDefaultSubnet = os.postActionCreateDefaultSubnet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
