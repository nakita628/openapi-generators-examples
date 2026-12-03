import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSophosPostureProviders = os.getSophosPostureProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSophosPostureProvidersId = os.getSophosPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSophosPostureProvidersId = os.putSophosPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSophosPostureProvidersId = os.deleteSophosPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSophosPostureProvidersId = os.patchSophosPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
