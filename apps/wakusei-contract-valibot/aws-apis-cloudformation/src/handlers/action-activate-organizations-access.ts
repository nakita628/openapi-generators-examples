import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionActivateOrganizationsAccess = os.getActionActivateOrganizationsAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionActivateOrganizationsAccess =
  os.postActionActivateOrganizationsAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
