import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const patchUser = os.patchUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserApiKeys = os.getUserApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserApiKeys = os.postUserApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserGroups = os.getUserGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserPublicKeys = os.getUserPublicKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserPublicKeys = os.postUserPublicKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
