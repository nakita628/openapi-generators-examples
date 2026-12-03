import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateQueue = os.getActionCreateQueue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateQueue = os.postActionCreateQueue.handler(async ({ input }) => { throw new Error('Not implemented') })
