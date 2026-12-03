import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizations = os.getOrganizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizations = os.postOrganizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationsOrganizationId = os.getOrganizationsOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchOrganizationsOrganizationId = os.patchOrganizationsOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
