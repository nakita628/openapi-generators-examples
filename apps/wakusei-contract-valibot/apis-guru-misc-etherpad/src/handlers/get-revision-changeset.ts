import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetRevisionChangeset = os.getGetRevisionChangeset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGetRevisionChangeset = os.postGetRevisionChangeset.handler(async ({ input }) => { throw new Error('Not implemented') })
