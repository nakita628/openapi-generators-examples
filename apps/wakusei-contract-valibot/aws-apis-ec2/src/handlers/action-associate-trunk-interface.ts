import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateTrunkInterface = os.getActionAssociateTrunkInterface.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAssociateTrunkInterface = os.postActionAssociateTrunkInterface.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
