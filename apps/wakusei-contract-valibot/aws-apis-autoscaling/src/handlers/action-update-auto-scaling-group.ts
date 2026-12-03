import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateAutoScalingGroup = os.getActionUpdateAutoScalingGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateAutoScalingGroup = os.postActionUpdateAutoScalingGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
