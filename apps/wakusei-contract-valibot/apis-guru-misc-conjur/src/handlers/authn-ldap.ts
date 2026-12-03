import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthnLdapServiceIdAccountLogin = os.getAuthnLdapServiceIdAccountLogin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthnLdapServiceIdAccountLoginAuthenticate =
  os.postAuthnLdapServiceIdAccountLoginAuthenticate.handler(async ({ input }) => { throw new Error('Not implemented') })
