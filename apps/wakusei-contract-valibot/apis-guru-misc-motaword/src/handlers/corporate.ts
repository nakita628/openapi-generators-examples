import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCorporate = os.getCorporate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCorporatePermissions = os.getCorporatePermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCorporateUserGroups = os.getCorporateUserGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCorporateUserGroups = os.postCorporateUserGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCorporateUsers = os.getCorporateUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCorporateUsers = os.postCorporateUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
