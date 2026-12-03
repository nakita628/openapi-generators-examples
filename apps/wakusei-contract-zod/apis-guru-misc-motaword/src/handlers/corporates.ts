import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCorporatesAll = os.getCorporatesAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCorporatesCorporateId = os.getCorporatesCorporateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCorporatesCorporateIdPermissions = os.getCorporatesCorporateIdPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCorporatesCorporateIdUserGroups = os.getCorporatesCorporateIdUserGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCorporatesCorporateIdUserGroups = os.postCorporatesCorporateIdUserGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCorporatesCorporateIdUsers = os.getCorporatesCorporateIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
