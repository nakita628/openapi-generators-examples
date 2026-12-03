import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBlocklistIdentifiers = os.getBlocklistIdentifiers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBlocklistIdentifiers = os.postBlocklistIdentifiers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBlocklistIdentifiersIdentifierId =
  os.deleteBlocklistIdentifiersIdentifierId.handler(async ({ input }) => { throw new Error('Not implemented') })
