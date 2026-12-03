import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAllowlistIdentifiers = os.getAllowlistIdentifiers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAllowlistIdentifiers = os.postAllowlistIdentifiers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAllowlistIdentifiersIdentifierId =
  os.deleteAllowlistIdentifiersIdentifierId.handler(async ({ input }) => { throw new Error('Not implemented') })
