import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUser = os.postUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserUserIdDisable = os.postUserUserIdDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserUserIdEnable = os.postUserUserIdEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserId = os.getUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserUserId = os.putUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdPermissionGroupsMaxResults =
  os.getUserUserIdPermissionGroupsMaxResults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserUserIdPassword = os.postUserUserIdPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
