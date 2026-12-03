import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachVerifiedAccessTrustProvider =
  os.getActionDetachVerifiedAccessTrustProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDetachVerifiedAccessTrustProvider =
  os.postActionDetachVerifiedAccessTrustProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
