import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConcurrencyGroupsList = os.getConcurrencyGroupsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConcurrencyGroupsPruneConcurrencyId =
  os.deleteConcurrencyGroupsPruneConcurrencyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConcurrencyGroupsIdKey = os.getConcurrencyGroupsIdKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConcurrencyGroupsIdKeyStatus = os.getConcurrencyGroupsIdKeyStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
