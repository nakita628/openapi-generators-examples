import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPriceRamps = os.getPriceRamps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPriceRamps = os.postPriceRamps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPriceRampsPriceRampIdDelete = os.postPriceRampsPriceRampIdDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPriceRampsPriceRampId = os.getPriceRampsPriceRampId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPriceRampsPriceRampId = os.postPriceRampsPriceRampId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
