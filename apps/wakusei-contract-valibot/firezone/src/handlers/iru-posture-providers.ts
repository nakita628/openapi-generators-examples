import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIruPostureProvidersId = os.getIruPostureProvidersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIruPostureProvidersId = os.putIruPostureProvidersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIruPostureProvidersId = os.deleteIruPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchIruPostureProvidersId = os.patchIruPostureProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIruPostureProviders = os.getIruPostureProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
