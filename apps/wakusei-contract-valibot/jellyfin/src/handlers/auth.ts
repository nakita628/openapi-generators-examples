import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthKeys = os.getAuthKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthKeys = os.postAuthKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthKeysKey = os.deleteAuthKeysKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthPasswordResetProviders = os.getAuthPasswordResetProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthProviders = os.getAuthProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
