import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPay = os.postPay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPayIndicativeQuote = os.postPayIndicativeQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPayFields = os.postPayFields.handler(async ({ input }) => { throw new Error('Not implemented') })
