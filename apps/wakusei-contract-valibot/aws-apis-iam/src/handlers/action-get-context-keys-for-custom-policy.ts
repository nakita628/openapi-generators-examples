import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetContextKeysForCustomPolicy =
  os.getActionGetContextKeysForCustomPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetContextKeysForCustomPolicy =
  os.postActionGetContextKeysForCustomPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
