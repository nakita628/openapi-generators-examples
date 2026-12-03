import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postNumberBuy = os.postNumberBuy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNumberCancel = os.postNumberCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNumberSearch = os.getNumberSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNumberUpdate = os.postNumberUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
