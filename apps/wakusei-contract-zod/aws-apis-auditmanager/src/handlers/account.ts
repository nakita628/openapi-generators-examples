import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAccountDeregisterAccount = os.postAccountDeregisterAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountDeregisterOrganizationAdminAccount =
  os.postAccountDeregisterOrganizationAdminAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountStatus = os.getAccountStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountOrganizationAdminAccount = os.getAccountOrganizationAdminAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountRegisterAccount = os.postAccountRegisterAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountRegisterOrganizationAdminAccount =
  os.postAccountRegisterOrganizationAdminAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
