import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putAuthnAccountApiKey = os.putAuthnAccountApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthnAccountLogin = os.getAuthnAccountLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAuthnAccountPassword = os.putAuthnAccountPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthnAccountLoginAuthenticate = os.postAuthnAccountLoginAuthenticate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
