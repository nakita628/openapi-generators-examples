import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateScalingParameters = os.getActionUpdateScalingParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateScalingParameters = os.postActionUpdateScalingParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
