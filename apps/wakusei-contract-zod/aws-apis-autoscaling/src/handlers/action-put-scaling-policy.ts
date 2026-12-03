import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutScalingPolicy = os.getActionPutScalingPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionPutScalingPolicy = os.postActionPutScalingPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
