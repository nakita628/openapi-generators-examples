import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCookies = os.getCookies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCookiesDelete = os.getCookiesDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCookiesSet = os.getCookiesSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCookiesSetNameValue = os.getCookiesSetNameValue.handler(async ({ input }) => { throw new Error('Not implemented') })
