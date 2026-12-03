import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRedirectUrls = os.getRedirectUrls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRedirectUrls = os.postRedirectUrls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRedirectUrlsId = os.getRedirectUrlsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRedirectUrlsId = os.deleteRedirectUrlsId.handler(async ({ input }) => { throw new Error('Not implemented') })
