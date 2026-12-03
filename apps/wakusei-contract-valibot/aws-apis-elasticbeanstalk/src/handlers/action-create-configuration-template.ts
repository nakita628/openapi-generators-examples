import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateConfigurationTemplate = os.getActionCreateConfigurationTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateConfigurationTemplate =
  os.postActionCreateConfigurationTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
