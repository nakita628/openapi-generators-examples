import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQueryExemplars = os.getQueryExemplars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueryExemplars = os.postQueryExemplars.handler(async ({ input }) => { throw new Error('Not implemented') })
