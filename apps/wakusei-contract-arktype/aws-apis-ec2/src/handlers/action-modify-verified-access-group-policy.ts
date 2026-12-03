import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVerifiedAccessGroupPolicy =
  os.getActionModifyVerifiedAccessGroupPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyVerifiedAccessGroupPolicy =
  os.postActionModifyVerifiedAccessGroupPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
