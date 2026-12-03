import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomTypes = os.getCustomTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomTypesCustomTypeGid = os.getCustomTypesCustomTypeGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
