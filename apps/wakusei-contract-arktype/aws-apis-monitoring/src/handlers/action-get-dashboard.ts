import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetDashboard = os.getActionGetDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetDashboard = os.postActionGetDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
