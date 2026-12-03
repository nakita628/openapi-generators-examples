import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountRoles = os.getAccountRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountRoles = os.postAccountRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountRolesId = os.getAccountRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountRolesId = os.putAccountRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountRolesId = os.deleteAccountRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountRolesId = os.patchAccountRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountRolesIdActivate = os.postAccountRolesIdActivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountRolesIdNotify = os.postAccountRolesIdNotify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountRolesIdToken = os.getAccountRolesIdToken.handler(async ({ input }) => { throw new Error('Not implemented') })
