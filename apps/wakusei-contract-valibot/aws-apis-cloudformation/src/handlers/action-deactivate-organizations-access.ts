import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeactivateOrganizationsAccess =
  os.getActionDeactivateOrganizationsAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeactivateOrganizationsAccess =
  os.postActionDeactivateOrganizationsAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
