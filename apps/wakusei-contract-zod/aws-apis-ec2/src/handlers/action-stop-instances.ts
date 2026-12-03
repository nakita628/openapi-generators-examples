import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStopInstances = os.getActionStopInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionStopInstances = os.postActionStopInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
