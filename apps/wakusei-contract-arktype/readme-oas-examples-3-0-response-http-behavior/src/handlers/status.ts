import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatus302 = os.getStatus302.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatus204 = os.getStatus204.handler(async ({ input }) => { throw new Error('Not implemented') })
