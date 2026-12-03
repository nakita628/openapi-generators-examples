import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResourcesServiceServiceId = os.getResourcesServiceServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getResourcesName = os.getResourcesName.handler(async ({ input }) => { throw new Error('Not implemented') })
