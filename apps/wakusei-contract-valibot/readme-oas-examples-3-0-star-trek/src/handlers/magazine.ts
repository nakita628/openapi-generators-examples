import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMagazine = os.getMagazine.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMagazineSearch = os.getMagazineSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMagazineSearch = os.postMagazineSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
