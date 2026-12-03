import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStopDBInstance = os.getActionStopDBInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionStopDBInstance = os.postActionStopDBInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
