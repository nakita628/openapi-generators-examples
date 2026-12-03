import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetVerifiedAccessGroupPolicy =
  os.getActionGetVerifiedAccessGroupPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetVerifiedAccessGroupPolicy =
  os.postActionGetVerifiedAccessGroupPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
