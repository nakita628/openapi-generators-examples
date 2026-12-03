import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSns = os.getSns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSns = os.postSns.handler(async ({ input }) => { throw new Error('Not implemented') })
