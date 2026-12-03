import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServiceOfferingNodes = os.getServiceOfferingNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceOfferingNodesId = os.getServiceOfferingNodesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
