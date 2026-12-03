import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateVerifiedAccessTrustProvider =
  os.getActionCreateVerifiedAccessTrustProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateVerifiedAccessTrustProvider =
  os.postActionCreateVerifiedAccessTrustProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
