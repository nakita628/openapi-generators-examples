import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthenticationAppkey = os.postAuthenticationAppkey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAuthenticationAppkey = os.putAuthenticationAppkey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAuthenticationAppkey = os.patchAuthenticationAppkey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthenticationAuthkey = os.getAuthenticationAuthkey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthenticationAuthkey = os.postAuthenticationAuthkey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAuthenticationAuthkey = os.putAuthenticationAuthkey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAuthenticationAuthkey = os.patchAuthenticationAuthkey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthenticationVerifyotp = os.getAuthenticationVerifyotp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
