import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCallback = os.getCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallback = os.postCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
