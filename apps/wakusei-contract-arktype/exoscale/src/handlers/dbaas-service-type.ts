import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDbaasServiceType = os.getDbaasServiceType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasServiceTypeServiceTypeName = os.getDbaasServiceTypeServiceTypeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
