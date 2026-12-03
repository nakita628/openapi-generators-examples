import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateTrunkInterface = os.getActionDisassociateTrunkInterface.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDisassociateTrunkInterface = os.postActionDisassociateTrunkInterface.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
