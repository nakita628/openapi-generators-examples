import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStores = os.getStores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoresId = os.getStoresId.handler(async ({ input }) => { throw new Error('Not implemented') })
