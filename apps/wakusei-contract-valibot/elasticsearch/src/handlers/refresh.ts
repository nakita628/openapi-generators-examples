import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRefresh = os.getRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRefresh = os.postRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
