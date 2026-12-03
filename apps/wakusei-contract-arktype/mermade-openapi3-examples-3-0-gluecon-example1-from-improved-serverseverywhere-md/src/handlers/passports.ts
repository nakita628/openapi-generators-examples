import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPassportsId = os.getPassportsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPassportsId = os.postPassportsId.handler(async ({ input }) => { throw new Error('Not implemented') })
