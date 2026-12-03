import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsers = os.putUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersBlocks = os.getUsersBlocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersBlocks = os.putUsersBlocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersBlocks = os.deleteUsersBlocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersExtensionsList = os.getUsersExtensionsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersExtensions = os.getUsersExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersExtensions = os.putUsersExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
