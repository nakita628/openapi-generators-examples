import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBgpDynamicNeighborsId = os.getBgpDynamicNeighborsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBgpDynamicNeighborsId = os.deleteBgpDynamicNeighborsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
