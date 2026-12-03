import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreatePublicIpv4Pool = os.getActionCreatePublicIpv4Pool.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreatePublicIpv4Pool = os.postActionCreatePublicIpv4Pool.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
