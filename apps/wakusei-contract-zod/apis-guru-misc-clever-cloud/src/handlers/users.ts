import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersId = os.getUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdApplications = os.getUsersIdApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdGitInfo = os.getUsersUserIdGitInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
