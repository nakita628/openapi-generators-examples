import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVerifiedAccessTrustProvider =
  os.getActionModifyVerifiedAccessTrustProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyVerifiedAccessTrustProvider =
  os.postActionModifyVerifiedAccessTrustProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
