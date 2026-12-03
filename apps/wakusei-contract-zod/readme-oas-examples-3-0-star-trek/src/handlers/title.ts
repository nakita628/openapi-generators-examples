import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTitle = os.getTitle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTitleSearch = os.getTitleSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTitleSearch = os.postTitleSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
