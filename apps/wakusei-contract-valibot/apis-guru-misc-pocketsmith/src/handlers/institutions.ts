import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInstitutionsId = os.getInstitutionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInstitutionsId = os.putInstitutionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInstitutionsId = os.deleteInstitutionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstitutionsIdAccounts = os.getInstitutionsIdAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
