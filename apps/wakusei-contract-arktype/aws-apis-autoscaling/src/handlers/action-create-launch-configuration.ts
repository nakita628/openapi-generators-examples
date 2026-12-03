import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateLaunchConfiguration = os.getActionCreateLaunchConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateLaunchConfiguration = os.postActionCreateLaunchConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
