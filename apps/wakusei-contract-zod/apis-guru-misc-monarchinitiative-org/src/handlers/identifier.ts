import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIdentifierMapperSourceTarget = os.getIdentifierMapperSourceTarget.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdentifierPrefixes = os.getIdentifierPrefixes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentifierPrefixesContractUri = os.getIdentifierPrefixesContractUri.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdentifierPrefixesExpandId = os.getIdentifierPrefixesExpandId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
