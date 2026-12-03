import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUser = os.getUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUser = os.putUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserIdentitiesAuthorize = os.getUserIdentitiesAuthorize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserIdentitiesIdentityId = os.deleteUserIdentitiesIdentityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserOauthGrants = os.getUserOauthGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserOauthGrants = os.deleteUserOauthGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
