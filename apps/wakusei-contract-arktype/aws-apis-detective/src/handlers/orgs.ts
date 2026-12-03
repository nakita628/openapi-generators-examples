import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOrgsDescribeOrganizationConfiguration =
  os.postOrgsDescribeOrganizationConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrgsDisableAdminAccount = os.postOrgsDisableAdminAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrgsEnableAdminAccount = os.postOrgsEnableAdminAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrgsAdminAccountslist = os.postOrgsAdminAccountslist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrgsUpdateOrganizationConfiguration =
  os.postOrgsUpdateOrganizationConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
