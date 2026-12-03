import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTargetResourceTypesResourceType = os.getTargetResourceTypesResourceType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTargetResourceTypes = os.getTargetResourceTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
