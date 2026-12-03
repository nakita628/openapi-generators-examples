import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDefenderPostureProvidersId = os.getDefenderPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDefenderPostureProvidersId = os.putDefenderPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDefenderPostureProvidersId = os.deleteDefenderPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDefenderPostureProvidersId = os.patchDefenderPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDefenderPostureProviders = os.getDefenderPostureProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
