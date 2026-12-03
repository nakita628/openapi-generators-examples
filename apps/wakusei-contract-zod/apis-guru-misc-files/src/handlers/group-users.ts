import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroupUsers = os.getGroupUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupUsers = os.postGroupUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupUsersId = os.deleteGroupUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchGroupUsersId = os.patchGroupUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
