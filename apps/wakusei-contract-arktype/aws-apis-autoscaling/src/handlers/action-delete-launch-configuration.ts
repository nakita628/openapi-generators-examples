import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteLaunchConfiguration = os.getActionDeleteLaunchConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteLaunchConfiguration = os.postActionDeleteLaunchConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
