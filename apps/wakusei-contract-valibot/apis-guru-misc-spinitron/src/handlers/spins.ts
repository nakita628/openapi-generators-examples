import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpins = os.getSpins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpins = os.postSpins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpinsId = os.getSpinsId.handler(async ({ input }) => { throw new Error('Not implemented') })
