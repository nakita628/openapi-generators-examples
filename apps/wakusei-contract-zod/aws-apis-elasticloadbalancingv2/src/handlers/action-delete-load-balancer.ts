import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteLoadBalancer = os.getActionDeleteLoadBalancer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteLoadBalancer = os.postActionDeleteLoadBalancer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
