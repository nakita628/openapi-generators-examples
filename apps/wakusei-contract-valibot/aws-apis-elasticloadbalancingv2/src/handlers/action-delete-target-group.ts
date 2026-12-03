import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTargetGroup = os.getActionDeleteTargetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteTargetGroup = os.postActionDeleteTargetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
