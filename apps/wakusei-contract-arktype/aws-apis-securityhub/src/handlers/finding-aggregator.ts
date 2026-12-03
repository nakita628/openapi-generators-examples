import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFindingAggregatorCreate = os.postFindingAggregatorCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteFindingAggregatorDeleteFindingAggregatorArn =
  os.deleteFindingAggregatorDeleteFindingAggregatorArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFindingAggregatorGetFindingAggregatorArn =
  os.getFindingAggregatorGetFindingAggregatorArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFindingAggregatorList = os.getFindingAggregatorList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFindingAggregatorUpdate = os.patchFindingAggregatorUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
