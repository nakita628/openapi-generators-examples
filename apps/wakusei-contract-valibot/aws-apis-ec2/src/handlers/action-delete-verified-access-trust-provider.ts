import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteVerifiedAccessTrustProvider =
  os.getActionDeleteVerifiedAccessTrustProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteVerifiedAccessTrustProvider =
  os.postActionDeleteVerifiedAccessTrustProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
