import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateAutoScalingGroup = os.getActionCreateAutoScalingGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateAutoScalingGroup = os.postActionCreateAutoScalingGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
