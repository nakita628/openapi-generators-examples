import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizationsServiceAccess = os.getOrganizationsServiceAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationsServiceAccess = os.postOrganizationsServiceAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
