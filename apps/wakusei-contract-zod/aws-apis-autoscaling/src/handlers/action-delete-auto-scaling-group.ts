import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteAutoScalingGroup = os.getActionDeleteAutoScalingGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteAutoScalingGroup = os.postActionDeleteAutoScalingGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
