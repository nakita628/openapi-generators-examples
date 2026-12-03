import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQshow = os.getQshow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQshow = os.putQshow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQshow = os.deleteQshow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchQshow = os.patchQshow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQshowList = os.getQshowList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQshowQuotes = os.getQshowQuotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQshowQuotesAdd = os.postQshowQuotesAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQshowQuotesRemove = os.postQshowQuotesRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
