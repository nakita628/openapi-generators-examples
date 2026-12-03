import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthLogin = os.postAuthLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthLogoutToken = os.deleteAuthLogoutToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthTokenBasicuserinformation = os.getAuthTokenBasicuserinformation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
