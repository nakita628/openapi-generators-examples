import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateConfigurationTemplate = os.getActionUpdateConfigurationTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateConfigurationTemplate =
  os.postActionUpdateConfigurationTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
