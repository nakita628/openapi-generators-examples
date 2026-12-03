import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserUserId = os.getUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserUserId = os.putUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserUserId = os.deleteUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUserUserId = os.patchUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdPermissions = os.getUserUserIdPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdTagTagId = os.getUserUserIdTagTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserUserIdTagTagId = os.putUserUserIdTagTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserUserIdTagTagId = os.deleteUserUserIdTagTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdTags = os.getUserUserIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
