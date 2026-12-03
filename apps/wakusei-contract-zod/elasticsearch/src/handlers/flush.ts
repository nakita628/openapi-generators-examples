import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFlush = os.getFlush.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFlush = os.postFlush.handler(async ({ input }) => { throw new Error('Not implemented') })
