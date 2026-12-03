import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoute = os.getRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRouteBatch = os.postRouteBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
