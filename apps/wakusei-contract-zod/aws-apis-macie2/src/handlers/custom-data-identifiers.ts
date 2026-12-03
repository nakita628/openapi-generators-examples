import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCustomDataIdentifiersGet = os.postCustomDataIdentifiersGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomDataIdentifiers = os.postCustomDataIdentifiers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomDataIdentifiersId = os.getCustomDataIdentifiersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCustomDataIdentifiersId = os.deleteCustomDataIdentifiersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomDataIdentifiersList = os.postCustomDataIdentifiersList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomDataIdentifiersTest = os.postCustomDataIdentifiersTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
