import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOauthApplications = os.getOauthApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthApplications = os.postOauthApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauthApplicationsOauthApplicationId =
  os.getOauthApplicationsOauthApplicationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOauthApplicationsOauthApplicationId =
  os.deleteOauthApplicationsOauthApplicationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOauthApplicationsOauthApplicationId =
  os.patchOauthApplicationsOauthApplicationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOauthApplicationsOauthApplicationIdLogo =
  os.putOauthApplicationsOauthApplicationIdLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthApplicationsOauthApplicationIdRotateSecret =
  os.postOauthApplicationsOauthApplicationIdRotateSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthApplicationsOauthApplicationIdRevokeToken =
  os.postOauthApplicationsOauthApplicationIdRevokeToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthApplicationsAccessTokensVerify =
  os.postOauthApplicationsAccessTokensVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
