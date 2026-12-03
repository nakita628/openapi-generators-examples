import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDashboardUserGet = os.postDashboardUserGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDashboardUserList = os.postDashboardUserList.handler(async ({ input }) => { throw new Error('Not implemented') })
