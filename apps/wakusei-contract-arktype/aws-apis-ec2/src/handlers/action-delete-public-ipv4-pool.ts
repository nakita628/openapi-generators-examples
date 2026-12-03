import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeletePublicIpv4Pool = os.getActionDeletePublicIpv4Pool.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeletePublicIpv4Pool = os.postActionDeletePublicIpv4Pool.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
