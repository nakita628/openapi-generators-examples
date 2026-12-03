import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCrmOwners202609 = os.getCrmOwners202609.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmOwners202609OwnerId = os.getCrmOwners202609OwnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
