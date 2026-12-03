import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVirtualCircuitsIdEvents = os.getVirtualCircuitsIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVirtualCircuitsId = os.getVirtualCircuitsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVirtualCircuitsId = os.putVirtualCircuitsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVirtualCircuitsId = os.deleteVirtualCircuitsId.handler(async ({ input }) => { throw new Error('Not implemented') })
