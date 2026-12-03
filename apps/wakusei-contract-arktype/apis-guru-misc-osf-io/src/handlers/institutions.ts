import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInstitutions = os.getInstitutions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstitutionsInstitutionId = os.getInstitutionsInstitutionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstitutionsInstitutionIdNodes = os.getInstitutionsInstitutionIdNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstitutionsInstitutionIdRegistrations =
  os.getInstitutionsInstitutionIdRegistrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstitutionsInstitutionIdUsers = os.getInstitutionsInstitutionIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
