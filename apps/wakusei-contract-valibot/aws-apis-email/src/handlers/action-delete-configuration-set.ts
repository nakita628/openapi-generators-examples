import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteConfigurationSet = os.getActionDeleteConfigurationSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteConfigurationSet = os.postActionDeleteConfigurationSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
