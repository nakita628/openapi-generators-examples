import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchCategories = os.getSearchCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchChannels = os.getSearchChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
