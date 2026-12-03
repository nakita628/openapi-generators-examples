import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLocation = os.getLocation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationSearch = os.getLocationSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocationSearch = os.postLocationSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
