import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachVerifiedAccessTrustProvider =
  os.getActionAttachVerifiedAccessTrustProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAttachVerifiedAccessTrustProvider =
  os.postActionAttachVerifiedAccessTrustProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
