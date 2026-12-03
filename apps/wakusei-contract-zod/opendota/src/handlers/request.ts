import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRequestJobId = os.getRequestJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRequestMatchId = os.postRequestMatchId.handler(async ({ input }) => { throw new Error('Not implemented') })
