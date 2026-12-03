import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableIpamOrganizationAdminAccount =
  os.getActionEnableIpamOrganizationAdminAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionEnableIpamOrganizationAdminAccount =
  os.postActionEnableIpamOrganizationAdminAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
