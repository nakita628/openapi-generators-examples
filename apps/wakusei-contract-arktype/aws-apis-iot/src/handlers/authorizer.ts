import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthorizerAuthorizerName = os.getAuthorizerAuthorizerName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthorizerAuthorizerName = os.postAuthorizerAuthorizerName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAuthorizerAuthorizerName = os.putAuthorizerAuthorizerName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAuthorizerAuthorizerName = os.deleteAuthorizerAuthorizerName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthorizerAuthorizerNameTest = os.postAuthorizerAuthorizerNameTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
