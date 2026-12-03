import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteRoute = os.getActionDeleteRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteRoute = os.postActionDeleteRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
