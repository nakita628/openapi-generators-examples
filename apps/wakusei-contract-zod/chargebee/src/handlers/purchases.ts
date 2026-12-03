import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPurchases = os.postPurchases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPurchasesEstimate = os.postPurchasesEstimate.handler(async ({ input }) => { throw new Error('Not implemented') })
