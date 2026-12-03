import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateRoute = os.getActionCreateRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateRoute = os.postActionCreateRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
