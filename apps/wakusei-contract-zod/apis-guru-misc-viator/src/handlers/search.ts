import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSearchFreetext = os.postSearchFreetext.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchProducts = os.postSearchProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchProductsCodes = os.postSearchProductsCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
