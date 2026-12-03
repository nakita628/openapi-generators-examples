import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateLaunchTemplate = os.getActionCreateLaunchTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateLaunchTemplate = os.postActionCreateLaunchTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
