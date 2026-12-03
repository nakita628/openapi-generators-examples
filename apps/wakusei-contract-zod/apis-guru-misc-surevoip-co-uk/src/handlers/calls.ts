import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCalls = os.getCalls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCalls = os.postCalls.handler(async ({ input }) => { throw new Error('Not implemented') })
