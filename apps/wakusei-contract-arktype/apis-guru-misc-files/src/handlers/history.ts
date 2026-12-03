import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHistory = os.getHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHistoryFilesPath = os.getHistoryFilesPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHistoryFoldersPath = os.getHistoryFoldersPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHistoryLogin = os.getHistoryLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHistoryUsersUserId = os.getHistoryUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
