import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoute = os.getRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRoute = os.postRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRouteInfo = os.getRouteInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
