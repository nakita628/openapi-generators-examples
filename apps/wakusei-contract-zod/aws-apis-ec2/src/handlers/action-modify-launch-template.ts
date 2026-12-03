import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyLaunchTemplate = os.getActionModifyLaunchTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyLaunchTemplate = os.postActionModifyLaunchTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
