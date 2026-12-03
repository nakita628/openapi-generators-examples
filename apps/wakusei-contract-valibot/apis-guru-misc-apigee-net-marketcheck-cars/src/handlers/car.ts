import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCarDealerInventoryActive = os.getCarDealerInventoryActive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCarRecallVin = os.getCarRecallVin.handler(async ({ input }) => { throw new Error('Not implemented') })
