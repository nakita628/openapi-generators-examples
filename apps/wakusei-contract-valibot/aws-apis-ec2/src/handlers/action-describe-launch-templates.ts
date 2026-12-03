import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLaunchTemplates = os.getActionDescribeLaunchTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeLaunchTemplates = os.postActionDescribeLaunchTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
