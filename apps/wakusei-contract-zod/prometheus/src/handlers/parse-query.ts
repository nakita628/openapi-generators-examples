import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getParseQuery = os.getParseQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postParseQuery = os.postParseQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
