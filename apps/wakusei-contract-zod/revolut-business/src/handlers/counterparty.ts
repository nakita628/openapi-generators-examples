import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCounterparty = os.postCounterparty.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCounterpartyCounterpartyId = os.getCounterpartyCounterpartyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCounterpartyCounterpartyId = os.deleteCounterpartyCounterpartyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
