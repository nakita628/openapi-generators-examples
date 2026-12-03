import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAutomatedDiscoveryConfiguration = os.getAutomatedDiscoveryConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAutomatedDiscoveryConfiguration = os.putAutomatedDiscoveryConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
