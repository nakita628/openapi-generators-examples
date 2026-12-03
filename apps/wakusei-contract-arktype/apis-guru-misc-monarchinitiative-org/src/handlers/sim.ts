import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSimCompare = os.getSimCompare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimCompare = os.postSimCompare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSimScore = os.getSimScore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimScore = os.postSimScore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSimSearch = os.getSimSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
