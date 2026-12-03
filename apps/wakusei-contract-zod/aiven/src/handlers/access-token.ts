import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccessToken = os.getAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccessToken = os.postAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccessTokenTokenPrefix = os.putAccessTokenTokenPrefix.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccessTokenTokenPrefix = os.deleteAccessTokenTokenPrefix.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
