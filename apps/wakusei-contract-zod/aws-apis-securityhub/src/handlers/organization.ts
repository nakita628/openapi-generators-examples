import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizationConfiguration = os.getOrganizationConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationConfiguration = os.postOrganizationConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationAdminDisable = os.postOrganizationAdminDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationAdminEnable = os.postOrganizationAdminEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrganizationAdmin = os.getOrganizationAdmin.handler(async ({ input }) => { throw new Error('Not implemented') })
