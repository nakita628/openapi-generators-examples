import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthorization = os.postAuthorization.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthorization = os.deleteAuthorization.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthorizationDevice = os.postAuthorizationDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthorizationDeviceCode = os.postAuthorizationDeviceCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthorizationProfile = os.postAuthorizationProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthorizationRefresh = os.postAuthorizationRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthorizationSso = os.postAuthorizationSso.handler(async ({ input }) => { throw new Error('Not implemented') })
