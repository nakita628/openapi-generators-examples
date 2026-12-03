import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSantaPostureProviders = os.getSantaPostureProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSantaPostureProvidersId = os.getSantaPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSantaPostureProvidersId = os.putSantaPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSantaPostureProvidersId = os.deleteSantaPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSantaPostureProvidersId = os.patchSantaPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
