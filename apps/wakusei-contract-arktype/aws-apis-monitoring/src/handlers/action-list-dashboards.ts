import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListDashboards = os.getActionListDashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListDashboards = os.postActionListDashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
