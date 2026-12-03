import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauth202609Token = os.postOauth202609Token.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauth202609TokenIntrospect = os.postOauth202609TokenIntrospect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOauth202609TokenRevoke = os.postOauth202609TokenRevoke.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
