import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNumbers = os.getNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNumbersBuyDedicatedNumber = os.postNumbersBuyDedicatedNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNumbersSearchCountrySearch1SearchType2 =
  os.getNumbersSearchCountrySearch1SearchType2.handler(async ({ input }) => { throw new Error('Not implemented') })
