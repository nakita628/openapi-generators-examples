import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSentinelonePostureProviders = os.getSentinelonePostureProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSentinelonePostureProvidersId = os.getSentinelonePostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSentinelonePostureProvidersId = os.putSentinelonePostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSentinelonePostureProvidersId = os.deleteSentinelonePostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSentinelonePostureProvidersId = os.patchSentinelonePostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
