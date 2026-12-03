import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersOnDutyLog = os.getUsersOnDutyLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersOnDutyLog = os.postUsersOnDutyLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersOnDutyLogId = os.getUsersOnDutyLogId.handler(async ({ input }) => { throw new Error('Not implemented') })
