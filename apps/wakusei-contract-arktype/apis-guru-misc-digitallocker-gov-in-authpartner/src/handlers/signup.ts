import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSignup1Demoauthverify = os.postSignup1Demoauthverify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSignup2Demoauth = os.postSignup2Demoauth.handler(async ({ input }) => { throw new Error('Not implemented') })
