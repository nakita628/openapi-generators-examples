import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPaymentProfileCreate = os.postPaymentProfileCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentProfileGet = os.postPaymentProfileGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentProfileRemove = os.postPaymentProfileRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
