import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRouteOutputFormat = os.getRouteOutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRouteOutputFormat = os.postRouteOutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
