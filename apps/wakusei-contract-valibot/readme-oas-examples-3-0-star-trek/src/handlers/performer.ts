import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPerformer = os.getPerformer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPerformerSearch = os.getPerformerSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPerformerSearch = os.postPerformerSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
