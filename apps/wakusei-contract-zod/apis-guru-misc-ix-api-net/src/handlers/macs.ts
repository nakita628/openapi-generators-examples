import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMacs = os.getMacs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMacs = os.postMacs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMacsId = os.getMacsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMacsId = os.deleteMacsId.handler(async ({ input }) => { throw new Error('Not implemented') })
