import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchShards = os.getSearchShards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchShards = os.postSearchShards.handler(async ({ input }) => { throw new Error('Not implemented') })
