import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsers = os.patchUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersDeactivate = os.postUsersDeactivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersDelete = os.postUsersDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersReactivate = os.postUsersReactivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersRestore = os.postUsersRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserId = os.deleteUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdDeactivate = os.postUsersUserIdDeactivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdEvent = os.postUsersUserIdEvent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdExport = os.getUsersUserIdExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdReactivate = os.postUsersUserIdReactivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
