import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutDashboard = os.getActionPutDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPutDashboard = os.postActionPutDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
