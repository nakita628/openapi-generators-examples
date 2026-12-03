import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListConfigurationSets = os.getActionListConfigurationSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListConfigurationSets = os.postActionListConfigurationSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
