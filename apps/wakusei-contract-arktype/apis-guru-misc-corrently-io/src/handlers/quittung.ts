import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQuittungCommit = os.postQuittungCommit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuittungCreate = os.postQuittungCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuittungPrepare = os.postQuittungPrepare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuittungTse = os.postQuittungTse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuittungTsedata = os.postQuittungTsedata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuittungTsesignature = os.postQuittungTsesignature.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuittungZugferd = os.getQuittungZugferd.handler(async ({ input }) => { throw new Error('Not implemented') })
