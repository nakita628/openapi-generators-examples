import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteConfigurationTemplate = os.getActionDeleteConfigurationTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteConfigurationTemplate =
  os.postActionDeleteConfigurationTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
