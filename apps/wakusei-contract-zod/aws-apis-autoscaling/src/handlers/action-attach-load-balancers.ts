import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachLoadBalancers = os.getActionAttachLoadBalancers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAttachLoadBalancers = os.postActionAttachLoadBalancers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
