import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomsearchV1 = os.getCustomsearchV1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomsearchV1Siterestrict = os.getCustomsearchV1Siterestrict.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
