import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTargetGroup = os.getActionCreateTargetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateTargetGroup = os.postActionCreateTargetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
