import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableIpamOrganizationAdminAccount =
  os.getActionDisableIpamOrganizationAdminAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisableIpamOrganizationAdminAccount =
  os.postActionDisableIpamOrganizationAdminAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
