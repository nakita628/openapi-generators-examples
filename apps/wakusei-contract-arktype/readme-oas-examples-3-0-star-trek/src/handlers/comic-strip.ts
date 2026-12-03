import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getComicStrip = os.getComicStrip.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getComicStripSearch = os.getComicStripSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postComicStripSearch = os.postComicStripSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
