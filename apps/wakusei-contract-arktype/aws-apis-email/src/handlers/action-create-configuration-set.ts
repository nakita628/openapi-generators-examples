import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateConfigurationSet = os.getActionCreateConfigurationSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateConfigurationSet = os.postActionCreateConfigurationSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
