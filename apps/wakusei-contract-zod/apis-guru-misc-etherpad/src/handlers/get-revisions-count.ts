import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetRevisionsCount = os.getGetRevisionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGetRevisionsCount = os.postGetRevisionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
