import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCrmObjectLibrary202609Enablement = os.getCrmObjectLibrary202609Enablement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCrmObjectLibrary202609EnablementObjectTypeId =
  os.getCrmObjectLibrary202609EnablementObjectTypeId.handler(async ({ input }) => { throw new Error('Not implemented') })
