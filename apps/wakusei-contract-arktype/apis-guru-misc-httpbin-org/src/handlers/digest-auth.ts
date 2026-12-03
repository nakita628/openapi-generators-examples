import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDigestAuthQopUserPasswd = os.getDigestAuthQopUserPasswd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDigestAuthQopUserPasswdAlgorithm = os.getDigestAuthQopUserPasswdAlgorithm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDigestAuthQopUserPasswdAlgorithmStaleAfter =
  os.getDigestAuthQopUserPasswdAlgorithmStaleAfter.handler(async ({ input }) => { throw new Error('Not implemented') })
